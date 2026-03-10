'use client';

import { RSSArticle } from '@/lib/rss';
import { ExternalLink, Bookmark, Share2, Clock, Tag } from 'lucide-react';
import { useState } from 'react';

interface ArticleCardProps {
  article: RSSArticle;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const [bookmarked, setBookmarked] = useState(false);
  const [imageError, setImageError] = useState(false);

  // 格式化时间
  const formatTime = (date: Date): string => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    if (days < 7) return `${days}天前`;
    return date.toLocaleDateString('zh-CN');
  };

  return (
    <article className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      {/* 图片 */}
      {article.imageUrl && !imageError && (
        <div className="relative aspect-video bg-gray-100">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
            loading="lazy"
          />
          {/* 来源标签 */}
          <span className="absolute top-3 left-3 px-2 py-1 bg-black/60 text-white text-xs font-medium rounded-lg">
            {article.source}
          </span>
        </div>
      )}

      {/* 无图片时的来源 */}
      {!article.imageUrl && (
        <div className="p-4 pb-0">
          <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-lg">
            {article.source}
          </span>
        </div>
      )}

      {/* 内容 */}
      <div className="p-4">
        {/* 时间 */}
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <Clock className="w-3 h-3 mr-1" />
          {formatTime(article.pubDate)}
        </div>

        {/* 标题 */}
        <a
          href={article.link}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-indigo-600 cursor-pointer">
            {article.title}
          </h3>
        </a>

        {/* 摘要 */}
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {article.description}
        </p>

        {/* 标签 */}
        {article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg hover:bg-gray-200 cursor-pointer"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* 操作按钮 */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <a
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700"
          >
            阅读原文
            <ExternalLink className="w-3 h-3" />
          </a>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setBookmarked(!bookmarked)}
              className={`p-2 rounded-lg transition-colors ${
                bookmarked
                  ? 'bg-yellow-100 text-yellow-600'
                  : 'hover:bg-gray-100 text-gray-400'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={bookmarked ? 'currentColor' : 'none'} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
