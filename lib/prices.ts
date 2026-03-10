// CoinGecko API（免费，无需 API Key）
const COINGECKO_API = 'https://api.coingecko.com/api/v3';

// 代币 ID 映射（CoinGecko 格式）
export const TOKEN_ID_MAP: Record<string, string> = {
  eth: 'ethereum',
  btc: 'bitcoin',
  usdt: 'tether',
  usdc: 'usd-coin',
  sol: 'solana',
  matic: 'matic-network',
  bnb: 'binancecoin',
  arb: 'arbitrum',
};

// 价格缓存（避免频繁请求）
const priceCache: Record<string, { price: number; timestamp: number }> = {};
const CACHE_DURATION = 60000; // 1分钟缓存

// 获取单个代币价格
export async function getTokenPrice(tokenId: string): Promise<number | null> {
  const geckoId = TOKEN_ID_MAP[tokenId.toLowerCase()];
  if (!geckoId) return null;

  // 检查缓存
  const cached = priceCache[geckoId];
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.price;
  }

  try {
    const response = await fetch(
      `${COINGECKO_API}/simple/price?ids=${geckoId}&vs_currencies=usd`,
      { next: { revalidate: 60 } } // Next.js 缓存 60 秒
    );

    if (!response.ok) throw new Error('API request failed');

    const data = await response.json();
    const price = data[geckoId]?.usd;

    if (price) {
      priceCache[geckoId] = { price, timestamp: Date.now() };
    }

    return price || null;
  } catch (error) {
    console.error('Failed to fetch price:', error);
    return cached?.price || null; // 返回缓存（如果有）
  }
}

// 批量获取价格
export async function getMultiplePrices(tokenIds: string[]): Promise<Record<string, number>> {
  const geckoIds = tokenIds
    .map((id) => TOKEN_ID_MAP[id.toLowerCase()])
    .filter(Boolean);

  if (geckoIds.length === 0) return {};

  try {
    const response = await fetch(
      `${COINGECKO_API}/simple/price?ids=${geckoIds.join(',')}&vs_currencies=usd`,
      { next: { revalidate: 60 } }
    );

    if (!response.ok) throw new Error('API request failed');

    const data = await response.json();
    const result: Record<string, number> = {};

    // 转换回原始 token ID
    for (const [id, tokenId] of Object.entries(TOKEN_ID_MAP)) {
      if (data[tokenId]?.usd) {
        result[id] = data[tokenId].usd;
        priceCache[tokenId] = { price: data[tokenId].usd, timestamp: Date.now() };
      }
    }

    return result;
  } catch (error) {
    console.error('Failed to fetch prices:', error);
    return {};
  }
}

// 获取价格变化（24h）
export async function getTokenPriceChange(tokenId: string): Promise<{
  price: number;
  change24h: number;
} | null> {
  const geckoId = TOKEN_ID_MAP[tokenId.toLowerCase()];
  if (!geckoId) return null;

  try {
    const response = await fetch(
      `${COINGECKO_API}/coins/${geckoId}?localization=false&tickers=false&community_data=false&developer_data=false`,
      { next: { revalidate: 60 } }
    );

    if (!response.ok) throw new Error('API request failed');

    const data = await response.json();

    return {
      price: data.market_data?.current_price?.usd || 0,
      change24h: data.market_data?.price_change_percentage_24h || 0,
    };
  } catch (error) {
    console.error('Failed to fetch price change:', error);
    return null;
  }
}
