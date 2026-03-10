import { Token } from '@/types/token';

// 常用代币列表
export const POPULAR_TOKENS: Token[] = [
  {
    id: 'eth',
    symbol: 'ETH',
    name: 'Ethereum',
    decimals: 18,
    chain: 'ethereum',
    logo: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
  },
  {
    id: 'usdt',
    symbol: 'USDT',
    name: 'Tether USD',
    decimals: 6,
    chain: 'ethereum',
    logo: 'https://cryptologos.cc/logos/tether-usdt-logo.png',
  },
  {
    id: 'usdc',
    symbol: 'USDC',
    name: 'USD Coin',
    decimals: 6,
    chain: 'ethereum',
    logo: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.png',
  },
  {
    id: 'btc',
    symbol: 'WBTC',
    name: 'Wrapped Bitcoin',
    decimals: 8,
    chain: 'ethereum',
    logo: 'https://cryptologos.cc/logos/wrapped-bitcoin-wbtc-logo.png',
  },
  {
    id: 'sol',
    symbol: 'SOL',
    name: 'Solana',
    decimals: 9,
    chain: 'solana',
    logo: 'https://cryptologos.cc/logos/solana-sol-logo.png',
  },
  {
    id: 'matic',
    symbol: 'MATIC',
    name: 'Polygon',
    decimals: 18,
    chain: 'polygon',
    logo: 'https://cryptologos.cc/logos/polygon-matic-logo.png',
  },
  {
    id: 'bnb',
    symbol: 'BNB',
    name: 'Binance Coin',
    decimals: 18,
    chain: 'bsc',
    logo: 'https://cryptologos.cc/logos/bnb-bnb-logo.png',
  },
  {
    id: 'arb',
    symbol: 'ARB',
    name: 'Arbitrum',
    decimals: 18,
    chain: 'arbitrum',
    logo: 'https://cryptologos.cc/logos/arbitrum-arb-logo.png',
  },
];

// 根据 symbol 查找代币
export function getTokenBySymbol(symbol: string): Token | undefined {
  return POPULAR_TOKENS.find(
    (t) => t.symbol.toLowerCase() === symbol.toLowerCase()
  );
}

// 根据链筛选代币
export function getTokensByChain(chain: string): Token[] {
  return POPULAR_TOKENS.filter(
    (t) => t.chain.toLowerCase() === chain.toLowerCase()
  );
}
