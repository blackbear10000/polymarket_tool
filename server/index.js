const express = require('express');
const cors = require('cors');
const { exec } = require('child_process');
const { promisify } = require('util');
require('dotenv').config();
const config = require('./config');

const execAsync = promisify(exec);

const app = express();
const PORT = config.PORT;

// 调试信息：显示当前配置
console.log('🔧 当前配置:');
console.log('  USE_PROXY:', config.USE_PROXY);
console.log('  PROXY_HOST:', config.PROXY_HOST);
console.log('  PROXY_PORT:', config.PROXY_PORT);
console.log('  PORT:', config.PORT);

// 中间件
app.use(cors());
app.use(express.json());

// 使用配置文件中的API基础URL
const POLYMARKET_API_BASE = config.POLYMARKET_API_BASE;

// 使用curl调用Polymarket API（因为curl已经证明可以正常工作）



// 代理获取市场数据的接口
app.get('/api/markets', async (req, res) => {
  try {
    const { end_date_min, end_date_max, closed, limit } = req.query;
    
    // 构建请求参数
    const params = {};
    
    // 只添加有值的参数
    if (end_date_min) params.end_date_min = end_date_min;
    if (end_date_max) params.end_date_max = end_date_max;
    if (closed !== undefined) params.closed = closed;
    if (limit) params.limit = limit;
    
    // 如果没有时间参数，设置默认时间范围（未来4小时）
    if (!end_date_min && !end_date_max) {
      const now = new Date();
      const maxTime = new Date(now.getTime() + 4 * 60 * 60 * 1000);
      params.end_date_min = now.toISOString();
      params.end_date_max = maxTime.toISOString();
    }

    console.log('请求Polymarket API:', `${POLYMARKET_API_BASE}/markets`, params);

    // 尝试调用Polymarket API（使用curl）
    try {
      console.log('开始调用API（使用curl）...');
      
      // 构建curl命令
      const queryString = new URLSearchParams(params).toString();
      let curlCommand = `curl -s "https://gamma-api.polymarket.com/markets?${queryString}"`;
      
      // 根据配置文件决定是否使用代理
      if (config.USE_PROXY) {
        curlCommand = `curl -s --proxy http://${config.PROXY_HOST}:${config.PROXY_PORT} "https://gamma-api.polymarket.com/markets?${queryString}"`;
        console.log('使用代理模式:', `${config.PROXY_HOST}:${config.PROXY_PORT}`);
      } else {
        console.log('直连模式');
      }
      
      console.log('执行命令:', curlCommand);
      
      const { stdout, stderr } = await execAsync(curlCommand, { timeout: config.REQUEST_TIMEOUT });
      
      if (stderr) {
        console.error('curl错误:', stderr);
        throw new Error(`curl执行错误: ${stderr}`);
      }
      
      // 解析JSON响应
      const data = JSON.parse(stdout);
      console.log('API响应成功，数据条数:', data.length);
      
      // 返回真实数据
      res.json(data);
    } catch (apiError) {
      console.log('Polymarket API调用失败');
      console.error('API错误详情:', apiError.message);
      
      // 返回错误信息
      res.status(500).json({
        error: 'API调用失败',
        message: apiError.message
      });
    }
  } catch (error) {
    console.error('服务器错误:', error.message);
    res.status(500).json({
      error: '服务器错误',
      message: error.message
    });
  }
});

// 健康检查接口
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    message: 'Polymarket Filter Server is running'
  });
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error('服务器错误:', err);
  res.status(500).json({
    error: '服务器内部错误',
    message: '服务器发生未知错误'
  });
});

// 404处理
app.use('*', (req, res) => {
  res.status(404).json({
    error: '接口不存在',
    message: `路径 ${req.originalUrl} 不存在`
  });
});

app.listen(PORT, () => {
  console.log(`🚀 后端服务器运行在 http://localhost:${PORT}`);
  console.log(`📊 健康检查: http://localhost:${PORT}/api/health`);
  console.log(`🔗 市场数据: http://localhost:${PORT}/api/markets`);
});
