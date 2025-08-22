import { Market, MarketDisplay } from '../types/market';

export const formatVolume = (volume: number): string => {
  if (volume >= 1000000) {
    return `${(volume / 1000000).toFixed(1)}M`;
  }
  if (volume >= 1000) {
    return `${(volume / 1000).toFixed(1)}K`;
  }
  return volume.toFixed(0);
};

export const formatPrice = (price: number): string => {
  return `${(price * 100).toFixed(1)}%`;
};

export const getTimeRemaining = (endDate: string): { text: string; minutes: number } => {
  const end = new Date(endDate);
  const now = new Date();
  const diff = end.getTime() - now.getTime();
  
  if (diff <= 0) return { text: '已结束', minutes: 0 };
  
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const totalMinutes = Math.floor(diff / (1000 * 60));
  
  let text = '';
  if (hours > 24) {
    const days = Math.floor(hours / 24);
    text = `${days}天${hours % 24}小时`;
  } else if (hours > 0) {
    text = `${hours}小时${minutes}分钟`;
  } else {
    text = `${minutes}分钟`;
  }
  
  return { text, minutes: totalMinutes };
};

export const getMarketStatus = (market: Market) => {
  const status = [];
  
  if (market.new) status.push({ label: '新', color: 'green' });
  if (market.featured) status.push({ label: '推荐', color: 'blue' });
  if (market.restricted) status.push({ label: '受限', color: 'orange' });
  
  if (market.competitive > 0.9) status.push({ label: '热门', color: 'red' });
  else if (market.competitive > 0.7) status.push({ label: '活跃', color: 'gold' });
  
  return status;
};

export const formatPrices = (outcomes: string, prices: string) => {
  const outcomeArray = JSON.parse(outcomes);
  const priceArray = JSON.parse(prices);
  return outcomeArray.map((outcome: string, index: number) => ({
    outcome,
    price: formatPrice(parseFloat(priceArray[index])),
    rawPrice: parseFloat(priceArray[index])
  }));
};

export const formatMarketForDisplay = (market: Market): MarketDisplay => {
  const timeInfo = getTimeRemaining(market.endDate);
  return {
    id: market.id,
    question: market.question,
    slug: market.slug,
    timeRemaining: timeInfo.text,
    timeRemainingMinutes: timeInfo.minutes,
    volumeFormatted: formatVolume(market.volumeNum),
    volume: market.volumeNum,
    liquidityFormatted: formatVolume(market.liquidityNum),
    liquidity: market.liquidityNum,
    volume24hrFormatted: formatVolume(market.volume24hr),
    volume24hr: market.volume24hr,
    prices: formatPrices(market.outcomes, market.outcomePrices),
    competitiveFormatted: formatPrice(market.competitive),
    competitive: market.competitive,
    spreadFormatted: `${(market.spread * 100).toFixed(1)}%`,
    statusTags: getMarketStatus(market)
  };
};
