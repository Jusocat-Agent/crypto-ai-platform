'use client';

import { useState, useEffect } from 'react';
import { usePrivy } from '@privy-io/react-auth';
import { LoginButton } from '@/components/Auth/LoginButton';
import { Header } from '@/components/Layout/Header';
import { 
  Wallet, 
  Copy, 
  RefreshCw, 
  TrendingUp,
  ArrowDownLeft,
  ArrowUpRight,
  ExternalLink,
  Loader2
} from 'lucide-react';

const MOCK_HOLDINGS = [
  { tokenId: 'eth', balance: 0.5 },
  { tokenId: 'btc', balance: 0.01 },
  { tokenId: 'sol', balance: 10 },
  { tokenId: 'usdt', balance: 100 },
];

const TOKEN_INFO: Record<string, { symbol: string; name: string; logo: string }> = {
  eth: { symbol: 'ETH', name: 'Ethereum', logo: 'https://cryptologos.cc/logos/ethereum-eth-logo.png' },
  btc: { symbol: 'WBTC', name: 'Wrapped Bitcoin', logo: 'https://cryptologos.cc/logos/wrapped-bitcoin-wbtc-logo.png' },
  sol: { symbol: 'SOL', name: 'Solana', logo: 'https://cryptologos.cc/logos/solana-sol-logo.png' },
  usdt: { symbol: 'USDT', name: 'Tether', logo: 'https://cryptologos.cc/logos/tether-usdt-logo.png' },
};

export default function WalletPage() {
  const { user, authenticated } = usePrivy();
  const [prices, setPrices] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/prices?tokens=${Object.keys(TOKEN_INFO).join(',')}`)
      .then(res => res.json())
      .then(data => { setPrices(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const totalValue = MOCK_HOLDINGS.reduce((sum, h) => sum + h.balance * (prices[h.tokenId] || 0), 0);

  if (!authenticated || !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Wallet className="w-10 h-10 text-indigo-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">欢迎使用 Crypto AI</h1>
          <p className="text-gray-600 mb-8">连接钱包开始您的加密货币之旅</p>
          <LoginButton />
        </div>
      </div>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 pb-20">
        <div className="max-w-2xl mx-auto px-4 pt-6">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white mb-6">
            <p className="text-sm opacity-90 mb-2">总资产</p>
            {loading ? <Loader2 className="w-8 h-8 animate-spin" /> : <h2 className="text-4xl font-bold">${totalValue.toFixed(2)}</h2>}
            <div className="flex items-center gap-2 text-sm mt-4">
              <TrendingUp className="w-4 h-4" />+2.34% <span className="opacity-75 ml-2">24h</span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3 mb-6">
            <button className="bg-white rounded-xl p-3 shadow-sm flex flex-col items-center gap-2">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <ArrowDownLeft className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-xs font-medium text-gray-700">充值</span>
            </button>
            <button className="bg-white rounded-xl p-3 shadow-sm flex flex-col items-center gap-2">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <ArrowUpRight className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-xs font-medium text-gray-700">提现</span>
            </button>
            <a href="/swap" className="bg-white rounded-xl p-3 shadow-sm flex flex-col items-center gap-2">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <RefreshCw className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-xs font-medium text-gray-700">兑换</span>
            </a>
            <button className="bg-white rounded-xl p-3 shadow-sm flex flex-col items-center gap-2">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <ExternalLink className="w-5 h-5 text-orange-600" />
              </div>
              <span className="text-xs font-medium text-gray-700">浏览器</span>
            </button>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm mb-6">
            <h3 className="text-sm font-medium text-gray-500 mb-3">钱包地址</h3>
            <div className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
              <code className="text-xs text-gray-700">{user.wallet?.address?.slice(0, 10)}...{user.wallet?.address?.slice(-8)}</code>
              <button onClick={() => { navigator.clipboard.writeText(user.wallet?.address || ''); alert('已复制！'); }} className="p-2 hover:bg-gray-200 rounded-lg">
                <Copy className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">我的资产（演示）</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {loading ? (
                <div className="p-8 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-indigo-600" /></div>
              ) : (
                MOCK_HOLDINGS.map((h) => {
                  const info = TOKEN_INFO[h.tokenId];
                  const price = prices[h.tokenId] || 0;
                  return (
                    <div key={h.tokenId} className="flex items-center justify-between p-4 hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <img src={info.logo} alt={info.symbol} className="w-10 h-10 rounded-full" />
                        <div>
                          <div className="font-medium">{info.symbol}</div>
                          <div className="text-xs text-gray-400">{info.name}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{h.balance} {info.symbol}</div>
                        <div className="text-sm text-gray-400">${(h.balance * price).toFixed(2)}</div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
          <p className="text-xs text-gray-400 text-center mt-4">💡 演示数据，展示真实价格</p>
        </div>
      </main>
    </>
  );
}
