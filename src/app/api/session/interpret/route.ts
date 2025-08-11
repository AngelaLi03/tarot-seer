import { NextRequest, NextResponse } from 'next/server';
import { sessionManager } from '@/lib/redis';
import tarotCards from '@/lib/cards';
import { fingerprint } from '@/lib/crypto';
import OpenAI from 'openai';

const SYSTEM_PROMPT = `你是一位专业塔罗占卜师。语气尊重、中立、具体。先简要总结用户问题，再按"每张牌：牌名（正/逆）→ 位置含义 → 象征含义 → 与问题的关系 → 可执行建议"。避免宿命论，提供 1-3 条短期行动建议。

请用中文回答，格式如下：
1. 总览（≤120字）
2. 分牌解读（每张3-5句）
3. 行动清单（3项以内，句首用动词）`;

// Types to avoid any
type Spread = 'three' | 'celtic' | 'custom';
interface DrawnCard {
  position: number;
  name: string;
  orientation: 'upright' | 'reversed';
  card_id: number;
}

function buildPrompt(question: string, spread: Spread, drawn: DrawnCard[]) {
  const spreadNames: Record<Spread, string> = {
    three: '三张牌（过去/现在/未来）',
    celtic: '凯尔特十字',
    custom: '自定义展开',
  };

  const positionNames: Record<Spread, string[]> = {
    three: ['过去', '现在', '未来'],
    celtic: ['现状', '挑战', '过去', '未来', '目标', '即将发生', '自我认知', '环境', '希望与恐惧', '结果'],
    custom: ['位置1', '位置2', '位置3'],
  };

  const cardsText = drawn
    .map((card, index) => {
      const positionName = positionNames[spread]?.[index] || `位置${card.position}`;
      return `${index + 1}) 位置=${positionName}，${card.name}（${card.orientation}）`;
    })
    .join('\n');

  const meaningsText = drawn
    .map((card) => {
      const cardMeta = tarotCards[card.card_id];
      return `- ${card.name}：${cardMeta.upright_meaning}；${card.orientation === 'reversed' ? '逆位：' + cardMeta.reversed_meaning : '正位：' + cardMeta.upright_meaning}`;
    })
    .join('\n');

  return `【用户问题】
${question}

【展开法】${spreadNames[spread]}
【抽到】
${cardsText}

【简要牌义元数据】
${meaningsText}

请输出：
- 1 段总览（≤120 字）
- 分牌解读（每张 3-5 句）
- 行动清单（3 项以内，句首用动词）`;
}

export async function POST(request: NextRequest) {
  try {
    const { session_id } = await request.json();
    if (!session_id) return NextResponse.json({ error: 'Session ID is required' }, { status: 400 });

    const session = await sessionManager.get(session_id);
    if (!session) return NextResponse.json({ error: 'Session not found' }, { status: 404 });

    if (new Date() > new Date(session.expires_at)) {
      return NextResponse.json({ error: 'Session expired' }, { status: 410 });
    }

    const spreadNeeds = { three: 3, celtic: 10, custom: 3 }[session.spread];
    if (session.consumed_positions.length < spreadNeeds) {
      return NextResponse.json({ error: `Need ${spreadNeeds} cards for interpretation` }, { status: 400 });
    }

    const drawn = [...session.consumed_positions]
      .sort((a, b) => a - b)
      .map((position) => {
        const cardId = session.deck_order[position];
        const cardMeta = tarotCards[cardId];
        const orientation = session.orientation_flags[position] ? 'reversed' : 'upright';
        return { position, name: cardMeta.name, orientation, card_id: cardId } as DrawnCard;
      });

    const prompt = buildPrompt(session.question, session.spread, drawn);

    // If no API key, return fallback immediately
    if (!process.env.OPENAI_API_KEY) {
      const fp = fingerprint(session.deck_order, session.orientation_flags, session.salt);
      const fallbackAnalysis = `## 总览\n基于您的问题"${session.question}"，塔罗牌显示了重要的指引。\n\n## 分牌解读\n${drawn
        .map((card) => {
          const cardMeta = tarotCards[card.card_id];
          const meaning = card.orientation === 'reversed' ? cardMeta.reversed_meaning : cardMeta.upright_meaning;
          return `**${card.name}（${card.orientation}）**：${meaning}`;
        })
        .join('\n\n')}\n\n## 行动清单\n- 反思当前情况\n- 保持开放心态\n- 相信内在直觉`;
      return NextResponse.json({ analysis: fallbackAnalysis, model: 'fallback-no-key', tokens_used: 0, fingerprint: fp });
    }

    try {
      // Short timeout to avoid long hangs
      const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY!, timeout: 15000 });
      const response = await client.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: prompt },
        ],
        max_tokens: 1000,
        temperature: 0.7,
      });

      const analysis = response.choices[0]?.message?.content || '';
      const tokensUsed = response.usage?.total_tokens || 0;
      const fp = fingerprint(session.deck_order, session.orientation_flags, session.salt);

      return NextResponse.json({ analysis, model: 'gpt-4o-mini', tokens_used: tokensUsed, fingerprint: fp });
    } catch (openaiError) {
      console.error('OpenAI error:', openaiError);

      const fallbackAnalysis = `## 总览\n基于您的问题"${session.question}"，塔罗牌显示了重要的指引。\n\n## 分牌解读\n${drawn
        .map((card) => {
          const cardMeta = tarotCards[card.card_id];
          const meaning = card.orientation === 'reversed' ? cardMeta.reversed_meaning : cardMeta.upright_meaning;
          return `**${card.name}（${card.orientation}）**：${meaning}`;
        })
        .join('\n\n')}\n\n## 行动清单\n- 反思当前情况\n- 保持开放心态\n- 相信内在直觉`;

      const fp = fingerprint(session.deck_order, session.orientation_flags, session.salt);
      return NextResponse.json({ analysis: fallbackAnalysis, model: 'fallback', tokens_used: 0, fingerprint: fp });
    }
  } catch (error) {
    console.error('Interpretation error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
