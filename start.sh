#!/bin/bash

echo "🚀 启动 Polymarket 市场筛选工具..."

# 检查Node.js是否安装
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 未找到Node.js，请先安装Node.js"
    exit 1
fi

# 检查npm是否安装
if ! command -v npm &> /dev/null; then
    echo "❌ 错误: 未找到npm，请先安装npm"
    exit 1
fi

echo "📦 安装前端依赖..."
cd "$(dirname "$0")"
npm install

echo "📦 安装后端依赖..."
cd server
npm install
cd ..

echo "🔧 启动后端服务器..."
cd server
npm run dev &
SERVER_PID=$!
cd ..

# 等待后端服务器启动
echo "⏳ 等待后端服务器启动..."
sleep 3

echo "🔧 启动前端开发服务器..."
npm run dev &
FRONTEND_PID=$!

echo "✅ 服务启动完成！"
echo "🌐 前端地址: http://localhost:3000"
echo "🔗 后端地址: http://localhost:3001"
echo "📊 健康检查: http://localhost:3001/api/health"

# 等待用户中断
echo ""
echo "按 Ctrl+C 停止所有服务"
trap "echo '🛑 正在停止服务...'; kill $SERVER_PID $FRONTEND_PID 2>/dev/null; exit" INT
wait
