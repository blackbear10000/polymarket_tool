@echo off
echo 🚀 启动 Polymarket 市场筛选工具...

echo 📦 安装前端依赖...
call npm install

echo 📦 安装后端依赖...
cd server
call npm install
cd ..

echo 🔧 启动后端服务器...
cd server
start "Backend Server" npm run dev
cd ..

echo ⏳ 等待后端服务器启动...
timeout /t 3 /nobreak >nul

echo 🔧 启动前端开发服务器...
start "Frontend Server" npm run dev

echo ✅ 服务启动完成！
echo 🌐 前端地址: http://localhost:3000
echo 🔗 后端地址: http://localhost:3001
echo 📊 健康检查: http://localhost:3001/api/health

echo.
echo 按任意键退出...
pause >nul
