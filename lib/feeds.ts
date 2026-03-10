// 新闻文章类型
export interface Article {
  id: string;
  title: string;
  summary: string;
  content?: string;
  source: string;
  sourceUrl: string;
  imageUrl?: string;
  publishedAt: Date;
  tags: string[];
  category: 'news' | 'analysis' | 'tutorial';
  language: 'en' | 'zh' | 'id';
}

// 模拟新闻数据
export const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Bitcoin Breaks $70,000: What\'s Next?',
    summary: 'Bitcoin has surged past $70,000 for the first time, driven by ETF inflows and institutional adoption.',
    source: 'CoinDesk',
    sourceUrl: 'https://coindesk.com',
    imageUrl: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800',
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    tags: ['Bitcoin', 'Market', 'ETF'],
    category: 'news',
    language: 'en',
  },
  {
    id: '2',
    title: '以太坊 Dencun 升级成功，Gas 费大幅降低',
    summary: '以太坊完成 Dencun 升级，Layer2 交易费用降低 90%，用户体验显著提升。',
    source: 'Decrypt',
    sourceUrl: 'https://decrypt.co',
    imageUrl: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800',
    publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    tags: ['Ethereum', 'Layer2', 'Upgrade'],
    category: 'news',
    language: 'zh',
  },
  {
    id: '3',
    title: 'Solana DeFi Ecosystem Hits $5B TVL',
    summary: 'Solana\'s DeFi ecosystem has reached $5 billion in total value locked, making it the second-largest DeFi chain.',
    source: 'The Block',
    sourceUrl: 'https://theblock.co',
    imageUrl: 'https://images.unsplash.com/photo-1642104704074-907c0698cbd9?w=800',
    publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    tags: ['Solana', 'DeFi', 'TVL'],
    category: 'news',
    language: 'en',
  },
  {
    id: '4',
    title: '新手指南：如何安全地购买和存储加密货币',
    summary: '本文介绍加密货币的购买渠道、钱包选择、安全存储方法，帮助新手安全入门。',
    source: 'Crypto News',
    sourceUrl: 'https://crypto.news',
    imageUrl: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800',
    publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    tags: ['Tutorial', 'Security', 'Wallet'],
    category: 'tutorial',
    language: 'zh',
  },
  {
    id: '5',
    title: 'AI + Crypto: The Next Big Trend?',
    summary: 'AI and crypto are converging, with new projects combining machine learning and blockchain technology.',
    source: 'CoinTelegraph',
    sourceUrl: 'https://cointelegraph.com',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
    publishedAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
    tags: ['AI', 'Trend', 'Analysis'],
    category: 'analysis',
    language: 'en',
  },
];

// 格式化时间
export function formatTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 60) return `${minutes}分钟前`;
  if (hours < 24) return `${hours}小时前`;
  if (days < 7) return `${days}天前`;
  return date.toLocaleDateString('zh-CN');
}
