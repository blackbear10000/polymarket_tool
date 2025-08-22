module.exports = {
  // 服务器配置
  PORT: process.env.PORT || 3001,
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  // API配置
  POLYMARKET_API_BASE: 'https://gamma-api.polymarket.com',
  REQUEST_TIMEOUT: 30000, // 30秒
  
  // 代理配置
  USE_PROXY: process.env.USE_PROXY === 'true',
  PROXY_HOST: process.env.PROXY_HOST || '127.0.0.1',
  PROXY_PORT: process.env.PROXY_PORT || 1087,
  
  // 默认参数
  DEFAULT_LIMIT: 100,
  DEFAULT_TIME_RANGE: 4 // 小时
};
