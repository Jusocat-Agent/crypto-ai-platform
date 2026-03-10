import { NextRequest, NextResponse } from 'next/server';
import { getTokenPrice, getMultiplePrices } from '@/lib/prices';

// GET /api/prices?tokens=eth,btc,sol
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const tokens = searchParams.get('tokens');

    if (!tokens) {
      return NextResponse.json({ error: 'Missing tokens parameter' }, { status: 400 });
    }

    const tokenIds = tokens.split(',').map((t) => t.trim().toLowerCase());

    // 单个代币
    if (tokenIds.length === 1) {
      const price = await getTokenPrice(tokenIds[0]);
      if (price === null) {
        return NextResponse.json({ error: 'Token not found' }, { status: 404 });
      }
      return NextResponse.json({ [tokenIds[0]]: price });
    }

    // 多个代币
    const prices = await getMultiplePrices(tokenIds);
    return NextResponse.json(prices);
  } catch (error) {
    console.error('Price API error:', error);
    return NextResponse.json({ error: 'Failed to fetch prices' }, { status: 500 });
  }
}
