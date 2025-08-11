import { NextRequest, NextResponse } from 'next/server';
import { secureShuffle, makeOrientationFlags, makeSalt, makeHmac } from '@/lib/crypto';
import { sessionManager } from '@/lib/redis';

const SECRET = process.env.APP_HMAC_SECRET!;

export async function POST(request: NextRequest) {
  try {
    const { spread = 'three', question = '' } = await request.json();

    // 验证输入
    if (!question.trim()) {
      return NextResponse.json(
        { error: 'Question is required' },
        { status: 400 }
      );
    }

    if (!['three', 'celtic', 'custom'].includes(spread)) {
      return NextResponse.json(
        { error: 'Invalid spread type' },
        { status: 400 }
      );
    }

    // 生成牌组顺序和正逆位
    const deck = Array.from({ length: 78 }, (_, i) => i + 1);
    const deck_order = secureShuffle(deck);
    const orientation_flags = makeOrientationFlags(deck.length);
    const salt = makeSalt();
    const hmac = makeHmac(SECRET, deck_order, orientation_flags, salt);

    // 创建会话
    const sessionId = await sessionManager.create({
      deck_order,
      orientation_flags,
      salt,
      hmac,
      spread,
      question: question.trim(),
      consumed_positions: [],
    });

    // 返回响应
    const spreadMeta = {
      three: { need: 3 },
      celtic: { need: 10 },
      custom: { need: 3 }, // 默认值
    }[spread];

    return NextResponse.json({
      session_id: sessionId,
      count: deck.length,
      layout: 'fan',
      hmac,
      spread_meta: spreadMeta,
    });
  } catch (error) {
    console.error('Session start error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
