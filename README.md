# Tarot Seer — 真实流程塔罗占卜 Web App

一个完整的塔罗占卜 Web 应用，支持可验证洗牌与用户亲手选牌，提供真实的塔罗占卜体验。

## ✨ 特性

- **真实流程模拟**：完整模拟线下塔罗流程，用户提出问题 → 系统洗牌 → 摊开背面牌阵 → 用户自行点选 → 翻牌 → AI解读
- **可验证洗牌**：使用加密安全的 Fisher-Yates 算法，提供 HMAC 指纹验证，确保公平性
- **用户亲手选牌**：用户完全自主选择牌的位置，系统不会"后算牌"
- **AI 专业解读**：基于 OpenAI GPT-4 的专业塔罗解读，提供结构化的分析
- **移动端优化**：流畅的动画效果，支持触摸操作
- **多种展开法**：支持三张牌、凯尔特十字等经典展开法

## 🚀 快速开始

### 环境要求

- Node.js 18+
- npm 或 yarn
- Redis 数据库（推荐使用 Upstash）

### 安装步骤

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd tarot-seer
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **配置环境变量**
   ```bash
   cp env.example .env.local
   ```
   
   编辑 `.env.local` 文件，填入必要的配置：
   ```env
   OPENAI_API_KEY="your-openai-api-key"
   REDIS_URL="your-redis-url"
   REDIS_TOKEN="your-redis-token"
   APP_HMAC_SECRET="your-random-secret"
   ```

4. **启动开发服务器**
   ```bash
   npm run dev
   ```

5. **访问应用**
   打开浏览器访问 [http://localhost:3000](http://localhost:3000)

## 🔧 技术栈

- **前端**：Next.js 14 (App Router) + TypeScript + React
- **样式**：TailwindCSS + Framer Motion
- **状态管理**：Zustand
- **后端**：Next.js API Routes
- **数据库**：Redis (Upstash)
- **AI 服务**：OpenAI GPT-4
- **加密**：Node.js crypto 模块

## 📁 项目结构

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API 路由
│   │   └── session/       # 会话相关 API
│   ├── reading/           # 占卜页面
│   └── page.tsx           # 首页
├── components/            # React 组件
│   ├── CardBack.tsx      # 卡牌背面
│   ├── CardFace.tsx      # 卡牌正面
│   ├── FanBoard.tsx      # 扇形牌阵
│   └── ErrorBanner.tsx   # 错误提示
└── lib/                  # 工具库
    ├── crypto.ts         # 加密工具
    ├── cards.ts          # 塔罗牌数据
    ├── redis.ts          # Redis 连接
    └── store.ts          # 状态管理
```

## 🎯 核心功能

### 1. 会话管理
- 创建加密安全的占卜会话
- 生成可验证的 HMAC 指纹
- 支持会话过期和清理

### 2. 洗牌算法
- 使用 Fisher-Yates 洗牌算法
- 加密安全的随机数生成
- 固定牌组顺序，确保公平性

### 3. 用户选牌
- 78 张牌扇形展示
- 用户完全自主选择
- 实时选择状态反馈

### 4. AI 解读
- 基于 OpenAI GPT-4 的专业解读
- 结构化输出（总览、分牌解读、行动建议）
- 支持回退到本地解读

## 🔐 安全特性

- **HMAC 验证**：每个会话都有唯一的 HMAC 指纹
- **会话指纹**：可公开的 SHA256 指纹用于验证
- **加密洗牌**：使用 Node.js crypto 模块确保随机性
- **防篡改**：所有关键数据都有签名验证

## 🎨 用户体验

- **流畅动画**：使用 Framer Motion 实现流畅的卡牌动画
- **响应式设计**：完美适配桌面和移动设备
- **无障碍支持**：支持键盘导航和屏幕阅读器
- **实时反馈**：清晰的状态提示和进度指示

## 🚀 部署

### Vercel 部署（推荐）

1. 将代码推送到 GitHub
2. 在 Vercel 中导入项目
3. 配置环境变量
4. 部署完成

### 其他平台

项目支持部署到任何支持 Next.js 的平台：
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📝 API 文档

### POST /api/session/start
创建新的占卜会话

**请求体：**
```json
{
  "question": "用户问题",
  "spread": "three" | "celtic" | "custom"
}
```

**响应：**
```json
{
  "session_id": "会话ID",
  "count": 78,
  "layout": "fan",
  "hmac": "HMAC指纹",
  "spread_meta": {"need": 3}
}
```

### POST /api/session/select
选择卡牌位置

**请求体：**
```json
{
  "session_id": "会话ID",
  "positions": [2, 9, 21],
  "hmac": "HMAC指纹"
}
```

### POST /api/session/interpret
生成塔罗解读

**请求体：**
```json
{
  "session_id": "会话ID"
}
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## ⚠️ 免责声明

本应用仅供娱乐和参考使用。塔罗占卜结果不应被视为专业建议或预测。请理性对待占卜结果，重要决策请咨询专业人士。

## 🆘 支持

如果您遇到问题或有建议，请：
1. 查看 [Issues](../../issues) 页面
2. 创建新的 Issue
3. 联系项目维护者

---

**Tarot Seer** - 让塔罗占卜更加真实可信 ✨

TODO: 
1. change card layout to real images
2. during analysis, show system running symbol