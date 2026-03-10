// RSS 源配置
export const RSS_FEEDS = [
  {
    id: 'coindesk',
    name: 'CoinDesk',
    url: 'https://www.coindesk.com/arc/outboundfeeds/rss/',
    category: 'news' as const,
  },
  {
    id: 'cointelegraph',
    name: 'CoinTelegraph',
    url: 'https://cointelegraph.com/rss',
    category: 'news' as const,
  },
  {
    id: 'decrypt',
    name: 'Decrypt',
    url: 'https://decrypt.co/feed',
    category: 'news' as const,
  },
];

// 文章类型
export interface RSSArticle {
  id: string;
  title: string;
  description: string;
  link: string;
  pubDate: Date;
  source: string;
  imageUrl?: string;
  tags: string[];
}

// 解析 RSS XML（简化版，不依赖外部库）
export function parseRSSFeed(xmlText: string, source: string): RSSArticle[] {
  const articles: RSSArticle[] = [];
  
  try {
    // 提取所有 <item> 标签
    const itemRegex = /<item>([\s\S]*?)<\/item>/gi;
    let match;

    while ((match = itemRegex.exec(xmlText)) !== null) {
      const item = match[1];
      
      // 提取字段
      const title = extractTag(item, 'title');
      const description = extractTag(item, 'description') || extractTag(item, 'content:encoded');
      const link = extractTag(item, 'link');
      const pubDateStr = extractTag(item, 'pubDate');
      const imageUrl = extractImage(item);

      if (title && link) {
        articles.push({
          id: Buffer.from(link).toString('base64').slice(0, 16),
          title: cleanText(title),
          description: cleanText(description).slice(0, 200),
          link,
          pubDate: pubDateStr ? new Date(pubDateStr) : new Date(),
          source,
          imageUrl,
          tags: extractTags(title + ' ' + description),
        });
      }
    }
  } catch (error) {
    console.error('RSS parse error:', error);
  }

  return articles;
}

// 提取 XML 标签内容
function extractTag(xml: string, tag: string): string {
  const regex = new RegExp(`<${tag}[^>]*><!\[CDATA\[(.*?)\]\]><\/${tag}>|<${tag}[^>]*>(.*?)<\/${tag}>`, 'i');
  const match = xml.match(regex);
  return match ? (match[1] || match[2] || '') : '';
}

// 提取图片 URL
function extractImage(xml: string): string | undefined {
  // 尝试多种格式
  const patterns = [
    /<media:content[^>]*url="([^"]+)"[^>]*>/i,
    /<enclosure[^>]*url="([^"]+)"[^>]*>/i,
    /<img[^>]*src="([^"]+)"[^>]*>/i,
  ];

  for (const pattern of patterns) {
    const match = xml.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }

  return undefined;
}

// 清理 HTML 标签
function cleanText(text: string): string {
  return text
    .replace(/<[^>]+>/g, '') // 移除 HTML 标签
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

// 提取标签（简单关键词匹配）
function extractTags(text: string): string[] {
  const keywords = [
    'Bitcoin', 'BTC', 'Ethereum', 'ETH', 'Solana', 'SOL',
    'DeFi', 'NFT', 'Layer2', 'ETF', 'SEC', 'FTX',
    'Binance', 'Coinbase', 'Polygon', 'Arbitrum',
  ];

  const found: string[] = [];
  const upperText = text.toUpperCase();

  for (const keyword of keywords) {
    if (upperText.includes(keyword.toUpperCase())) {
      found.push(keyword);
    }
  }

  return found.slice(0, 3);
}
