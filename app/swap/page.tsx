'use client';

import { useState, useEffect, useCallback } from 'react';
import { usePrivy } from '@privy-io/react-auth';
import { TokenSelector } from '@/components/Swap/TokenSelector';
import { getTokenBySymbol } from '@/lib/tokens';
import { Token, SwapQuote } from '@/types/token';
import { 
  ArrowDownUp, 
  Settings, 
  RefreshCw,
  AlertCircle,
  Loader2,
  Wallet
} from 'lucide-react';

export default function SwapPage() {
  const { authenticated } = usePrivy();
  
  // 代币选择
  const [fromToken, setFromToken] = useState<Token>(() => getTokenBySymbol('USDT')!);
  const [toToken, setToToken] = useState<Token>(() => getTokenBySymbol('ETH')!);
  const [fromAmount, setFromAmount] = useState<string>('');
  
  // 报价相关
  const [quote, setQuote] = useState<SwapQuote | null>(null);
  const [loading, setLoading] = useState(false);
  const [quoteError, setQuoteError] = useState<string | null>(null);
  
  // 交易相关
  const [swapping, setSwapping] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  
  // 设置相关
  const [slippage, setSlippage] = useState(0.5);
  const [showSettings, setShowSettings] = useState(false);

  // 交换代币
  const handleSwapTokens = useCallback(() => {
    const temp = fromToken;
    setFromToken(toToken);
    setToToken(temp);
    setFromAmount('');
    setQuote(null);
  }, [fromToken, toToken]);

  // 获取报价（使用真实价格）
  const fetchQuote = useCallback(async () => {
    if (!fromAmount || parseFloat(fromAmount) <= 0) {
      setQuote(null);
      return;
    }

    setLoading(true);
    setQuoteError(null);

    try {
      const response = await fetch(
        `/api/prices?tokens=${fromToken.id},${toToken.id}`
      );
      
      if (!response.ok) throw new Error('Failed to fetch prices');
      
      const prices = await response.json();
      const fromPrice = prices[fromToken.id];
      const toPrice = prices[toToken.id];

      if (!fromPrice || !toPrice) {
        throw new Error('Price not available');
      }

      const rate = fromPrice / toPrice;
      const toAmount = parseFloat(fromAmount) * rate;
      const fromValueUSD = parseFloat(fromAmount) * fromPrice;
      
      const gasFeeMap: Record<string, number> = {
        ethereum: 5.50,
        solana: 0.01,
        polygon: 0.10,
        bsc: 0.50,
        arbitrum: 0.50,
      };
      const gasFee = gasFeeMap[fromToken.chain] || 5.00;
      
      setQuote({
        fromToken,
        toToken,
        fromAmount: parseFloat(fromAmount),
        toAmount,
        rate,
        priceImpact: fromValueUSD > 10000 ? 0.5 : 0.1,
        gasFee,
        slippage,
        estimatedTime: 30,
      });
    } catch (error) {
      setQuoteError('获取报价失败，请重试');
    } finally {
      setLoading(false);
    }
  }, [fromAmount, fromToken, toToken, slippage]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (fromAmount) fetchQuote();
    }, 500);
    return () => clearTimeout(timer);
  }, [fromAmount, fetchQuote]);

  const handleSwap = async () => {
    if (!quote || !authenticated) return;
    setSwapping(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('交易成功！（模拟）');
      setShowConfirm(false);
      setFromAmount('');
      setQuote(null);
    } catch (error) {
      alert('交易失败，请重试');
    } finally {
      setSwapping(false);
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center p-8">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Wallet className="w-8 h-8 text-indigo-600" />
          </div>
          <h2 className="text-xl font-semibold mb-2">连接钱包</h2>
          <p className="text-gray-500">请先连接钱包以使用 Swap 功能</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold">Swap</h1>
          <button onClick={() => setShowSettings(!showSettings)} className="p-2 hover:bg-gray-100 rounded-lg">
            <Settings className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 pt-6">
        {showSettings && (
          <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">滑点设置</span>
              <span className="text-sm text-gray-500">{slippage}%</span>
            </div>
            <div className="flex gap-2">
              {[0.1, 0.5, 1.0].map((s) => (
                <button
                  key={s}
                  onClick={() => setSlippage(s)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium ${
                    slippage === s ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {s}%
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-gray-200 p-4 mb-2">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500">支付</span>
            <span className="text-sm text-gray-500">余额: 0.00 {fromToken.symbol}</span>
          </div>
          <div className="flex items-center gap-3">
            <TokenSelector selectedToken={fromToken} onSelect={setFromToken} excludeToken={toToken} />
            <input
              type="number"
              value={fromAmount}
              onChange={(e) => setFromAmount(e.target.value)}
              placeholder="0.0"
              className="flex-1 text-right text-2xl font-medium outline-none bg-transparent"
            />
          </div>
        </div>

        <div className="relative h-0 flex items-center justify-center z-10">
          <button onClick={handleSwapTokens} className="w-10 h-10 bg-white border-4 border-gray-50 rounded-xl flex items-center justify-center hover:bg-gray-50 shadow-sm">
            <ArrowDownUp className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-4 -mt-1">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500">获得</span>
            {quote && <span className="text-sm text-gray-500">≈ ${quote.toAmount.toFixed(2)}</span>}
          </div>
          <div className="flex items-center gap-3">
            <TokenSelector selectedToken={toToken} onSelect={setToToken} excludeToken={fromToken} />
            <div className="flex-1 text-right text-2xl font-medium text-gray-400">
              {loading ? <Loader2 className="w-6 h-6 animate-spin inline" /> : quote?.toAmount.toFixed(6) || '0.0'}
            </div>
          </div>
        </div>

        {quote && (
          <div className="mt-4 bg-gray-50 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">汇率</span>
              <span className="font-medium">1 {fromToken.symbol} = {quote.rate.toFixed(6)} {toToken.symbol}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">网络费用</span>
              <span className="font-medium">≈ ${quote.gasFee.toFixed(2)}</span>
            </div>
          </div>
        )}

        <div className="mt-6">
          {!fromAmount ? (
            <button disabled className="w-full py-4 bg-gray-200 text-gray-400 rounded-xl font-medium">输入金额</button>
          ) : loading ? (
            <button disabled className="w-full py-4 bg-indigo-400 text-white rounded-xl font-medium flex items-center justify-center gap-2">
              <Loader2 className="w-5 h-5 animate-spin" />获取报价中...
            </button>
          ) : quote ? (
            <button onClick={() => setShowConfirm(true)} className="w-full py-4 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700">
              确认 Swap
            </button>
          ) : (
            <button onClick={fetchQuote} className="w-full py-4 bg-gray-200 text-gray-600 rounded-xl font-medium hover:bg-gray-300 flex items-center justify-center gap-2">
              <RefreshCw className="w-5 h-5" />获取报价
            </button>
          )}
        </div>
      </div>

      {showConfirm && quote && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50">
          <div className="bg-white w-full sm:max-w-md sm:rounded-2xl rounded-t-2xl p-6">
            <h3 className="text-lg font-semibold mb-4">确认交易</h3>
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-gray-500">支付</span>
                <div className="text-right">
                  <div className="font-semibold">{quote.fromAmount} {fromToken.symbol}</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">获得</span>
                <div className="font-semibold">{quote.toAmount.toFixed(6)} {toToken.symbol}</div>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowConfirm(false)} disabled={swapping} className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl font-medium">取消</button>
              <button onClick={handleSwap} disabled={swapping} className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-medium flex items-center justify-center gap-2">
                {swapping ? <><Loader2 className="w-5 h-5 animate-spin" />处理中...</> : '确认'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
