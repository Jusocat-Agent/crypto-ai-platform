import { useState, useEffect } from 'react';
import { usePrivy } from '@privy-io/react-auth';
import { LoginButton } from '@/components/Auth/LoginButton';
import { Header } from '@/components/Layout/Header';

// 禁用静态生成
export const dynamic = 'force-dynamic';
import { 
  Wallet, 
  Copy, 
  RefreshCw, 
  TrendingUp, 
  TrendingDown,
  ArrowDownLeft,
  ArrowUpRight,
  ExternalLink,
  Loader2
} from 'lucide-react';

// 模拟持仓（演示用）
const MOCK_HOLDINGS = [
  { tokenId: 'eth', balance: 0.5 },
  { tokenId: 'btc', balance: 0.01 },
  { tokenId: 'sol', balance: 10 },
  { tokenId: 'usdt', balance: 100 },
];

// Token 元数据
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
  const [refreshing, setRefreshing] = useState(false);

  // 获取价格
  const fetchPrices = async () => {
    try {
      const tokens = Object.keys(TOKEN_INFO).join(',');
      const response = await fetch(`/api/prices?tokens=${tokens}`);
      if (response.ok) {
        const data = await response.json();
        setPrices(data);
      }
    } catch (error) {
      console.error('Failed to fetch prices:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPrices();
  }, []);

  // 计算总资产
  const totalValue = MOCK_HOLDINGS.reduce((sum, h) => {
    const price = prices[h.tokenId] || 0;
    return sum + h.balance * price;
  }, 0);

  // 刷新
  const handleRefresh = () => {
    setRefreshing(true);
    fetchPrices();
  };

  // 未登录状态
  if (!authenticated || !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Wallet className="w-10 h-10 text-indigo-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            欢迎使用 Crypto AI
          </h1>
          <p className="text-gray-600 mb-8">
            连接钱包开始您的加密货币之旅
          </p>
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
          {/* 资产总览卡片 */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white mb-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm opacity-90">总资产</p>
              <button 
                onClick={handleRefresh}
                disabled={refreshing}
                className="p-1 hover:bg-white/20 rounded-lg transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              </button>
            </div>
            <div className="flex items-baseline gap-2 mb-4">
              {loading ? (
                <Loader2 className="w-8 h-8 animate-spin" />
              ) : (
                <>
                  <h2 className="text-4xl font-bold">
                    ${totalValue.toFixed(2)}
                  </h2>
                  <span className="text-sm opacity-75">USD</span>
                </>
              )}
            </div>
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>+2.34%</span>
              <span className="opacity-75 ml-2">24h</span>
            </div>
          </div>

          {/* 快捷操作 */}
          <div className="grid grid-cols-4 gap-3 mb-6">
            <button className="bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center gap-2">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <ArrowDownLeft className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-xs font-medium text-gray-700">充值</span>
            </button>
            
            <button className="bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center gap-2">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <ArrowUpRight className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-xs font-medium text-gray-700">提现</span>
            </button>
            
            <a href="/swap" className="bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center gap-2">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <RefreshCw className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-xs font-medium text-gray-700">兑换</span>
            </a>
            
            <button className="bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center gap-2">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <ExternalLink className="w-5 h-5 text-orange-600" />
              </div>
              <span className="text-xs font-medium text-gray-700">浏览器</span>
            </button>
          </div>

          {/* 钱包地址 */}
          <div className="bg-white rounded-xl p-4 shadow-sm mb-6">
            <h3 className="text-sm font-medium text-gray-500 mb-3">钱包地址</h3>
            <div className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
              <code className="text-xs text-gray-700 break-all">
                {user.wallet?.address?.slice(0, 10)}...{user.wallet?.address?.slice(-8)}
              </code>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(user.wallet?.address || '');
                  alert('地址已复制！');
                }}
                className="ml-3 p-2 hover:bg-gray-200 rounded-lg transition-colors flex-shrink-0"
              >
                <Copy className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          {/* 资产列表 */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">我的资产（演示）</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {loading ? (
                <div className="p-8 text-center">
                  <Loader2 className="w-8 h-8 animate-spin mx-auto text-indigo-600" />
                </div>
              ) : (
                MOCK_HOLDINGS.map((holding) => {
                  const info = TOKEN_INFO[holding.tokenId];
                  const price = prices[holding.tokenId] || 0;
                  const value = holding.balance * price;

                  return (
                    <div key={holding.tokenId} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <img
                          src={info.logo}
                          alt={info.symbol}
                          className="w-10 h-10 rounded-full"
                        />
                        <div>
                          <div className="font-medium">{info.symbol}</div>
                          <div className="text-xs text-gray-400">{info.name}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{holding.balance} {info.symbol}</div>
                        <div className="text-sm text-gray-400">
                          ${value.toFixed(2)}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <p className="text-xs text-gray-400 text-center mt-4">
            💡 演示数据，展示真实价格
          </p>
        </div>
      </main>
    </>
  );
}
