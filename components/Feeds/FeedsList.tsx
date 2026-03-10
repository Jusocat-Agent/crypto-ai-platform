'use client';

import { useState, useEffect, useCallback } from 'react';
import { ArticleCard } from '@/components/Feeds/ArticleCard';
import { RSSArticle } from '@/lib/rss';
import { Search, RefreshCw, Newspaper, Loader2, WifiOff } from 'lucide-react';

type CategoryFilter = 'all' | 'news' | 'analysis' | 'tutorial';

export function FeedsList() {
  const [articles, setArticles] = useState<RSSArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [refreshing, setRefreshing] = useState(false);

  // 获取文章
  const fetchArticles = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/feeds');
      if (!response.ok) throw new Error('Failed to fetch');

      const data = await response.json();
      setArticles(data.articles || []);
    } catch (err) {
      setError('加载失败，请检查网络');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  // 过滤文章
  const filteredArticles = articles.filter((article) => {
    // 搜索过滤
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchTitle = article.title.toLowerCase().includes(query);
      const matchTags = article.tags.some((tag) =>
        tag.toLowerCase().includes(query)
      );
      if (!matchTitle && !matchTags) return false;
    }

    return true;
  });

  return (
    <div className="max-w-2xl mx-auto">
      {/* 搜索栏 */}
      <div className="sticky top-16 z-30 bg-white/80 backdrop-blur-lg border-b border-gray-200 py-4 -mx-4 px-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="搜索新闻、项目、代币..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-100 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            onClick={() => fetchArticles(true)}
            disabled={refreshing}
            className="p-2 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
          >
            <RefreshCw className={`w-5 h-5 text-gray-600 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* 分类过滤 */}
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
          {[
            { key: 'all', label: '全部' },
            { key: 'news', label: '新闻' },
          ].map((filter) => (
            <button
              key={filter.key}
              onClick={() => setCategoryFilter(filter.key as CategoryFilter)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                categoryFilter === filter.key
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* 加载中 */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-10 h-10 animate-spin text-indigo-600 mb-4" />
          <p className="text-gray-500">加载新闻中...</p>
        </div>
      )}

      {/* 错误 */}
      {error && (
        <div className="flex flex-col items-center justify-center py-20">
          <WifiOff className="w-12 h-12 text-gray-300 mb-4" />
          <p className="text-gray-500 mb-4">{error}</p>
          <button
            onClick={() => fetchArticles()}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            重试
          </button>
        </div>
      )}

      {/* 文章列表 */}
      {!loading && !error && (
        <div className="mt-6 space-y-4">
          {filteredArticles.length === 0 ? (
            <div className="text-center py-12">
              <Newspaper className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400">暂无相关内容</p>
            </div>
          ) : (
            filteredArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))
          )}
        </div>
      )}

      {/* 来源说明 */}
      {!loading && !error && articles.length > 0 && (
        <p className="text-xs text-gray-400 text-center mt-6 mb-4">
          新闻来源：CoinDesk, CoinTelegraph, Decrypt
        </p>
      )}
    </div>
  );
}
