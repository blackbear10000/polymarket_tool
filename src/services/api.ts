import axios from 'axios';
import { Market, FilterOptions } from '../types/market';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

export const fetchMarkets = async (options: FilterOptions): Promise<Market[]> => {
  try {
    const now = new Date();
    const endDateMin = now.toISOString();
    const endDateMax = new Date(now.getTime() + options.timeRange * 60 * 60 * 1000).toISOString();
    
    const response = await axios.get(`${API_BASE_URL}/markets`, {
      params: {
        end_date_min: endDateMin,
        end_date_max: endDateMax,
        closed: false,
        limit: 100
      },
      timeout: 10000
    });
    
    return response.data;
  } catch (error) {
    console.error('获取市场数据失败:', error);
    
    if (axios.isAxiosError(error)) {
      if (error.response) {
        throw new Error(`API错误: ${error.response.data?.message || error.response.statusText}`);
      } else if (error.request) {
        throw new Error('无法连接到服务器，请检查后端服务是否运行');
      } else {
        throw new Error(`请求错误: ${error.message}`);
      }
    }
    
    throw new Error('获取市场数据失败');
  }
};

export const filterMarkets = (markets: Market[], options: FilterOptions): Market[] => {
  return markets.filter(market => {
    // 时间筛选
    const endTime = new Date(market.endDate);
    const now = new Date();
    const maxTime = new Date(now.getTime() + options.timeRange * 60 * 60 * 1000);
    
    if (endTime < now || endTime > maxTime) return false;
    
    // 状态筛选
    if (market.closed) return false;
    
    // 价格筛选
    const prices = JSON.parse(market.outcomePrices).map(Number);
    if (!prices.some(price => price > options.priceThreshold)) return false;
    
    // 交易量筛选
    if (options.minVolume && market.volumeNum < options.minVolume) return false;
    
    // 流动性筛选
    if (options.minLiquidity && market.liquidityNum < options.minLiquidity) return false;
    
    // 竞争指数筛选
    if (options.competitiveRange) {
      const [min, max] = options.competitiveRange;
      if (market.competitive < min || market.competitive > max) return false;
    }
    
    // 市场类型筛选
    if (options.marketType === 'new' && !market.new) return false;
    if (options.marketType === 'featured' && !market.featured) return false;
    
    return true;
  }).sort((a, b) => b.competitive - a.competitive);
};
