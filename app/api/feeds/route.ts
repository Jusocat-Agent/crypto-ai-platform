import { NextRequest, NextResponse } from 'next/server';
import { RSS_FEEDS, parseRSSFeed } from '@/lib/rss';

// 缓存（5分钟）
let cache: {
  articles: ReturnType<typeof parseRSSFeed>;
  timestamp: number;
} | null = null;

const CACHE_DURATION = 5 * 60 * 1000; // 5分钟

export async function GET(req: NextRequest) {
  try {
    // 检查缓存
    if (cache && Date.now() - cache.timestamp < CACHE_DURATION) {
      return NextResponse.json({
        articles: cache.articles,
        cached: true,
      });
    }

    // 并行获取所有 RSS 源
    const fetchPromises = RSS_FEEDS.map(async (feed) => {
      try {
        const response = await fetch(feed.url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; CryptoAI/1.0)',
          },
        });

        if (!response.ok) {
          console.error(`Failed to fetch ${feed.name}: ${response.status}`);
          return [];
        }

        const xmlText = await response.text();
        return parseRSSFeed(xmlText, feed.name);
      } catch (error) {
        console.error(`Error fetching ${feed.name}:`, error);
        return [];
      }
    });

    const results = await Promise.all(fetchPromises);
    const allArticles = results.flat();

    // 按时间排序
    allArticles.sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

    // 取前 50 条
    const articles = allArticles.slice(0, 50);

    // 更新缓存
    cache = {
      articles,
      timestamp: Date.now(),
    };

    return NextResponse.json({
      articles,
      cached: false,
    });
  } catch (error) {
    console.error('RSS API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch feeds' },
      { status: 500 }
    );
  }
}
