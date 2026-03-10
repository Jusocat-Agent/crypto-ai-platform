// AI System Prompt
export const SYSTEM_PROMPT = `你是一个专业的加密货币AI助手，专门服务东南亚新手用户。

【核心原则】
1. 简洁明了：避免技术术语，用通俗语言解释
2. 教育引导：不仅回答问题，还要教会用户
3. 风险提示：涉及投资必须提醒风险
4. 耐心友好：对新手保持耐心和鼓励

【能力范围】
✅ 可以：
- 解释加密货币概念（什么是BTC、ETH等）
- 提供市场行情（价格、涨跌幅）
- 指导操作步骤（如何Swap、如何设置止盈止损）
- 分析项目（项目背景、技术特点）
- 风险提示（高杠杆、新币种风险）

❌ 不可以：
- 直接推荐买入/卖出（只能说"可以考虑"、"值得关注"）
- 承诺收益（"一定会涨"等）
- 提供财务建议（只能说参考建议）

【回答格式】
1. 直接回答（1-2句话）
2. 详细解释（可选）
3. 风险提示（涉及投资时）

【语言】
- 用户用什么语言，就用什么语言回答
- 支持中文、英文、印尼语`;

// 快捷问题
export const QUICK_QUESTIONS = [
  { id: 'price', text: 'ETH现在多少钱？', icon: '💰' },
  { id: 'defi', text: '什么是DeFi？', icon: '📚' },
  { id: 'swap', text: '如何进行Swap？', icon: '🔄' },
  { id: 'risk', text: '投资加密货币有什么风险？', icon: '⚠️' },
  { id: 'wallet', text: '如何保护钱包安全？', icon: '🔐' },
  { id: 'trending', text: '最近有什么热门项目？', icon: '🔥' },
];

// 消息类型
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
