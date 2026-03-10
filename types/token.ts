// Token 类型定义
export interface Token {
  id: string;
  symbol: string;
  name: string;
  logo?: string;
  decimals: number;
  address?: string;
  chain: string;
  balance?: number;
  price?: number;
}

// Swap 报价
export interface SwapQuote {
  fromToken: Token;
  toToken: Token;
  fromAmount: number;
  toAmount: number;
  rate: number;
  priceImpact: number;
  gasFee: number;
  slippage: number;
  route?: string[];
  estimatedTime?: number;
}

// 交易状态
export type TransactionStatus = 'pending' | 'success' | 'failed';

// 交易记录
export interface Transaction {
  id: string;
  type: 'swap' | 'bridge' | 'transfer';
  fromToken: Token;
  toToken: Token;
  fromAmount: number;
  toAmount: number;
  status: TransactionStatus;
  txHash?: string;
  createdAt: Date;
  completedAt?: Date;
}
