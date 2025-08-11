import { Redis } from '@upstash/redis';
import { randomUUID } from 'crypto';

// 会话接口
export interface Session {
  id: string;
  deck_order: number[];
  orientation_flags: number[];
  salt: string;
  hmac: string;
  spread: 'three' | 'celtic' | 'custom';
  question: string;
  consumed_positions: number[];
  created_at: string;
  expires_at: string;
}

// Minimal client interface we need
interface KvClient {
  set: (key: string, value: string, opts?: { ex?: number }) => Promise<void>;
  get: (key: string) => Promise<unknown | null>;
  del: (key: string) => Promise<void>;
  exists: (key: string) => Promise<number>;
}

// In-memory fallback when Upstash is not configured
class InMemoryRedis implements KvClient {
  private store = new Map<string, { value: string; expiresAt?: number }>();

  async set(key: string, value: string, opts?: { ex?: number }) {
    const expiresAt = opts?.ex ? Date.now() + opts.ex * 1000 : undefined;
    this.store.set(key, { value, expiresAt });
  }

  async get(key: string) {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (entry.expiresAt && Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return null;
    }
    return entry.value;
  }

  async del(key: string) {
    this.store.delete(key);
  }

  async exists(key: string) {
    const val = await this.get(key);
    return val ? 1 : 0;
  }
}

// Upstash adapter to match KvClient
class UpstashAdapter implements KvClient {
  constructor(private client: Redis) {}

  async set(key: string, value: string, opts?: { ex?: number }) {
    if (typeof opts?.ex === 'number') {
      await this.client.set(key, value, { ex: opts.ex });
    } else {
      await this.client.set(key, value);
    }
  }

  async get(key: string) {
    return this.client.get(key);
  }

  async del(key: string) {
    await this.client.del(key);
  }

  async exists(key: string) {
    return this.client.exists(key);
  }
}

const isUpstashConfigured = Boolean(process.env.REDIS_URL && process.env.REDIS_TOKEN);

// 创建Redis客户端（Upstash or in-memory fallback）
export const redis: KvClient = isUpstashConfigured
  ? new UpstashAdapter(new Redis({ url: process.env.REDIS_URL!, token: process.env.REDIS_TOKEN! }))
  : new InMemoryRedis();

const getTtlSeconds = () => parseInt(process.env.SESSION_TTL_SECONDS || '1800', 10);

// 会话管理工具
export const sessionManager = {
  // 创建会话
  async create(sessionData: Omit<Session, 'id' | 'created_at' | 'expires_at'>): Promise<string> {
    const id = randomUUID();
    const now = new Date();
    const expiresAt = new Date(now.getTime() + getTtlSeconds() * 1000);

    const session: Session = {
      ...sessionData,
      id,
      created_at: now.toISOString(),
      expires_at: expiresAt.toISOString(),
    };

    await redis.set(`sess:${id}`, JSON.stringify(session), { ex: getTtlSeconds() });
    return id;
  },

  // 获取会话（兼容 Upstash 返回对象或字符串）
  async get(id: string): Promise<Session | null> {
    const data = await redis.get(`sess:${id}`);
    if (!data) return null;

    if (typeof data === 'string') {
      try {
        return JSON.parse(data) as Session;
      } catch (e) {
        throw new Error('Failed to parse session JSON string');
      }
    }

    if (typeof data === 'object') {
      return data as Session;
    }

    throw new Error('Unexpected session format from Redis');
  },

  // 更新会话
  async update(id: string, updates: Partial<Session>): Promise<void> {
    const session = await this.get(id);
    if (!session) throw new Error('Session not found');

    const updatedSession: Session = { ...session, ...updates } as Session;
    await redis.set(`sess:${id}`, JSON.stringify(updatedSession), { ex: getTtlSeconds() });
  },

  // 删除会话
  async delete(id: string): Promise<void> {
    await redis.del(`sess:${id}`);
  },

  // 检查会话是否存在
  async exists(id: string): Promise<boolean> {
    const count = await redis.exists(`sess:${id}`);
    return count === 1;
  },
};
