import { NextRequest, NextResponse } from 'next/server';
import { sessionManager } from '@/lib/redis';
import tarotCards from '@/lib/cards';

export async function POST(request: NextRequest) {
  try {
    const { session_id, positions = [], hmac } = await request.json();

    if (!session_id || !hmac || !Array.isArray(positions)) {
      return NextResponse.json({ error: 'Session ID, HMAC and positions are required' }, { status: 400 });
    }

    const session = await sessionManager.get(session_id);
    if (!session) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    if (session.hmac !== hmac) {
      return NextResponse.json({ error: 'Invalid HMAC' }, { status: 400 });
    }

    if (new Date() > new Date(session.expires_at)) {
      return NextResponse.json({ error: 'Session expired' }, { status: 410 });
    }

    // sanitize positions: integers within 0..77
    const normalizedPositions = positions
      .map((p: unknown) => (typeof p === 'number' && Number.isInteger(p) ? p : -1))
      .filter((p: number) => p >= 0 && p < 78);

    const freshPositions = normalizedPositions.filter((p: number) => !session.consumed_positions.includes(p));

    const spreadNeeds = {
      three: 3,
      celtic: 10,
      custom: 3,
    }[session.spread];

    if (session.consumed_positions.length + freshPositions.length > spreadNeeds) {
      return NextResponse.json({ error: `Maximum ${spreadNeeds} cards allowed for this spread` }, { status: 400 });
    }

    const cards = freshPositions.map((position: number) => {
      const cardId = session.deck_order[position];
      const cardMeta = tarotCards[cardId];
      const orientation = session.orientation_flags[position] ? 'reversed' : 'upright';
      return { position, card_id: cardId, name: cardMeta.name, orientation, image_url: cardMeta.image_url };
    });

    await sessionManager.update(session_id, {
      consumed_positions: [...session.consumed_positions, ...freshPositions],
    });

    return NextResponse.json({ cards });
  } catch (error) {
    console.error('Card selection error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
