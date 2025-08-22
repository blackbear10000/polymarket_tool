export interface Market {
  // 基础信息
  id: string;
  question: string;
  slug: string;
  
  // 时间信息
  endDate: string;
  
  // 市场选项
  outcomes: string;
  outcomePrices: string;
  
  // 交易数据（数值格式）
  volumeNum: number;
  liquidityNum: number;
  volume24hr: number;
  
  // 市场状态
  active: boolean;
  closed: boolean;
  new: boolean;
  featured: boolean;
  
  // 交易指标
  competitive: number;
  spread: number;
  lastTradePrice: number;
  bestBid: number;
  bestAsk: number;
  
  // 其他信息
  image?: string;
  description?: string;
  restricted: boolean;
}

export interface FilterOptions {
  timeRange: number;
  priceThreshold: number;
  minVolume?: number;
  minLiquidity?: number;
  competitiveRange?: [number, number];
  marketType?: 'all' | 'new' | 'featured';
}

export interface MarketDisplay {
  id: string;
  question: string;
  slug: string;
  timeRemaining: string;
  timeRemainingMinutes: number; // 添加用于排序的分钟数
  volumeFormatted: string;
  volume: number; // 添加原始数值用于排序
  liquidityFormatted: string;
  liquidity: number; // 添加原始数值用于排序
  volume24hrFormatted: string;
  volume24hr: number; // 添加原始数值用于排序
  prices: Array<{
    outcome: string;
    price: string;
    rawPrice: number;
  }>;
  competitiveFormatted: string;
  competitive: number; // 添加原始数值用于排序
  spreadFormatted: string;
  statusTags: Array<{
    label: string;
    color: string;
  }>;
}
