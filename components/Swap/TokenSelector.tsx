'use client';

import { useState, useRef, useEffect } from 'react';
import { Token } from '@/types/token';
import { POPULAR_TOKENS } from '@/lib/tokens';
import { Search, ChevronDown } from 'lucide-react';

interface TokenSelectorProps {
  selectedToken: Token;
  onSelect: (token: Token) => void;
  excludeToken?: Token;
  label?: string;
}

export function TokenSelector({
  selectedToken,
  onSelect,
  excludeToken,
  label,
}: TokenSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 过滤代币
  const filteredTokens = POPULAR_TOKENS.filter((token) => {
    // 排除已选中的代币
    if (excludeToken && token.id === excludeToken.id) return false;
    // 搜索过滤
    if (search) {
      return (
        token.symbol.toLowerCase().includes(search.toLowerCase()) ||
        token.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    return true;
  });

  // 点击外部关闭
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {label && (
        <label className="text-sm text-gray-500 mb-1 block">{label}</label>
      )}
      
      {/* 触发按钮 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
      >
        {selectedToken.logo ? (
          <img
            src={selectedToken.logo}
            alt={selectedToken.symbol}
            className="w-6 h-6 rounded-full"
          />
        ) : (
          <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold">
            {selectedToken.symbol[0]}
          </div>
        )}
        <span className="font-medium">{selectedToken.symbol}</span>
        <ChevronDown className="w-4 h-4 text-gray-400" />
      </button>

      {/* 下拉菜单 */}
      {isOpen && (
        <div className="absolute z-50 mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
          {/* 搜索框 */}
          <div className="p-3 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="搜索代币..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                autoFocus
              />
            </div>
          </div>

          {/* 代币列表 */}
          <div className="max-h-64 overflow-y-auto">
            {filteredTokens.length === 0 ? (
              <div className="p-4 text-center text-gray-400 text-sm">
                未找到代币
              </div>
            ) : (
              filteredTokens.map((token) => (
                <button
                  key={token.id}
                  onClick={() => {
                    onSelect(token);
                    setIsOpen(false);
                    setSearch('');
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                >
                  {token.logo ? (
                    <img
                      src={token.logo}
                      alt={token.symbol}
                      className="w-8 h-8 rounded-full"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-bold">
                      {token.symbol[0]}
                    </div>
                  )}
                  <div className="flex-1 text-left">
                    <div className="font-medium">{token.symbol}</div>
                    <div className="text-xs text-gray-400">{token.name}</div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
