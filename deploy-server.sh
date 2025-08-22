#!/bin/bash

echo "🚀 部署 Polymarket 筛选工具到服务器"

# 获取服务器IP
SERVER_IP=$(hostname -I | awk '{print $1}')
echo "📡 服务器IP: $SERVER_IP"

# 创建生产环境配置文件
echo "⚙️ 创建生产环境配置..."
cat > .env.production << EOF
# 生产环境配置
VITE_API_BASE_URL=http://$SERVER_IP:3001/api
EOF

echo "📦 安装依赖..."
npm install

echo "📦 安装后端依赖..."
cd server && npm install && cd ..

echo "🔨 构建前端..."
npm run build

echo "🔧 启动后端服务器..."
cd server
nohup node index.js > ../logs/backend.log 2>&1 &
BACKEND_PID=$!
cd ..

echo "⏳ 等待后端启动..."
sleep 3

echo "🌐 启动前端服务器..."
nohup npx serve -s dist -l 3000 > logs/frontend.log 2>&1 &
FRONTEND_PID=$!

# 创建日志目录
mkdir -p logs

echo "✅ 部署完成！"
echo "📊 后端服务器 PID: $BACKEND_PID"
echo "🌐 前端服务器 PID: $FRONTEND_PID"
echo "📝 日志文件:"
echo "   - 后端: logs/backend.log"
echo "   - 前端: logs/frontend.log"
echo ""
echo "🔗 访问地址:"
echo "   - 前端: http://$SERVER_IP:3000"
echo "   - 后端: http://$SERVER_IP:3001"
echo ""
echo "🛑 停止服务: pkill -f 'node index.js' && pkill -f 'serve'"

# 保存PID到文件
echo $BACKEND_PID > logs/backend.pid
echo $FRONTEND_PID > logs/frontend.pid
