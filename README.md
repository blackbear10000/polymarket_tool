# Polymarket 市场筛选工具

一个用于筛选和展示 Polymarket 平台上符合条件的预测市场的前端应用。

## 功能特性

- 🔍 **智能筛选**：支持时间范围、价格阈值、交易量等多维度筛选
- 📊 **数据展示**：格式化显示交易量、价格、竞争指数等关键信息
- 🎯 **状态标识**：直观显示新市场、推荐市场、热门市场等状态
- 📱 **响应式设计**：支持桌面端和移动端访问
- ⚡ **实时更新**：点击市场卡片直接跳转到 Polymarket 详情页

## 技术栈

- **前端框架**：React 18 + TypeScript
- **UI组件库**：Ant Design
- **构建工具**：Vite
- **HTTP客户端**：Axios
- **后端框架**：Express.js
- **代理服务器**：Node.js + CORS

## 快速开始

### 方式一：使用启动脚本（推荐）

**macOS/Linux:**
```bash
./start.sh
```

**Windows:**
```cmd
start.bat
```

### 方式二：手动启动

1. **安装依赖**
```bash
# 安装前端依赖
npm install

# 安装后端依赖
cd server
npm install
cd ..
```

2. **启动后端服务器**
```bash
cd server
npm run dev
```

3. **启动前端开发服务器**
```bash
npm run dev
```

### 访问地址

- **前端应用**：http://localhost:3000
- **后端API**：http://localhost:3001
- **健康检查**：http://localhost:3001/api/health

### 环境配置

#### 代理设置

在 `server` 目录下创建 `.env` 文件（参考 `config.example.js`）：

```bash
# 启用代理（推荐）
USE_PROXY=true

# 或禁用代理（直连）
USE_PROXY=false
```

#### 配置说明

- `USE_PROXY`: 是否使用代理服务器
  - `true`: 使用代理（适用于需要代理访问外网的环境）
  - `false`: 直连（适用于可以直接访问外网的环境）
- `PROXY_HOST`: 代理服务器地址（默认：127.0.0.1）
- `PROXY_PORT`: 代理服务器端口（默认：1087）

### 构建生产版本

```bash
npm run build
```

### 服务器部署

#### 方式一：使用部署脚本（推荐）

```bash
# 给脚本执行权限
chmod +x deploy-server.sh

# 运行部署脚本
./deploy-server.sh
```

#### 方式二：手动部署

1. **配置环境变量**
```bash
# 复制环境变量示例文件
cp env.example .env.production

# 编辑配置文件，设置正确的API地址
# VITE_API_BASE_URL=http://your-server-ip:3001/api
```

2. **构建和部署**
```bash
# 安装依赖
npm install
cd server && npm install && cd ..

# 构建前端
npm run build

# 启动后端
cd server
nohup node index.js > ../logs/backend.log 2>&1 &

# 启动前端（使用serve）
nohup npx serve -s dist -l 3000 > logs/frontend.log 2>&1 &
```

#### 服务器访问地址

- **前端应用**：http://your-server-ip:3000
- **后端API**：http://your-server-ip:3001
- **健康检查**：http://your-server-ip:3001/api/health

#### 环境变量配置

创建 `.env.production` 文件：

```bash
# 生产环境配置
VITE_API_BASE_URL=http://your-server-ip:3001/api
```

**注意**：将 `your-server-ip` 替换为实际的服务器IP地址。

## 使用说明

1. **设置筛选条件**：
   - 时间范围：选择未来几小时内结束的市场
   - 价格阈值：筛选存在高概率选项的市场
   - 交易量/流动性：设置最小阈值
   - 市场类型：筛选新市场或推荐市场

2. **查看结果**：
   - 市场卡片显示关键信息
   - 点击卡片跳转到 Polymarket 详情页
   - 支持按竞争指数排序

3. **数据说明**：
   - 交易量：显示为K/M单位
   - 价格：显示为百分比格式
   - 时间：显示为倒计时格式
   - 竞争指数：显示为百分比

## 项目结构

```
├── src/                    # 前端源码
│   ├── components/         # React组件
│   │   ├── FilterPanel.tsx # 筛选面板
│   │   ├── MarketCard.tsx  # 市场卡片
│   │   └── MarketList.tsx  # 市场列表
│   ├── services/           # API服务
│   │   └── api.ts         # 数据获取和筛选
│   ├── types/             # TypeScript类型定义
│   │   └── market.ts      # 市场数据类型
│   ├── utils/             # 工具函数
│   │   └── formatters.ts  # 数据格式化
│   ├── App.tsx            # 主应用组件
│   ├── main.tsx           # 应用入口
│   └── index.css          # 全局样式
├── server/                # 后端源码
│   ├── index.js           # 服务器主文件
│   ├── config.js          # 配置文件
│   └── package.json       # 后端依赖
├── public/                # 静态资源
├── package.json           # 前端依赖
├── start.sh              # 启动脚本(macOS/Linux)
├── start.bat             # 启动脚本(Windows)
└── README.md             # 项目说明
```

## 开发说明

### 筛选逻辑

1. **时间筛选**：获取指定时间范围内结束的市场
2. **状态筛选**：只显示未关闭的活跃市场
3. **价格筛选**：检查是否存在价格超过阈值的选项
4. **排序**：按竞争指数降序排列

### 数据格式化

- 交易量：大数字格式化为K/M单位
- 价格：概率值转换为百分比
- 时间：ISO格式转换为倒计时
- 竞争指数：数值转换为百分比

## 架构说明

### 前后端分离架构

- **前端**：React + TypeScript + Ant Design
- **后端**：Express.js 代理服务器
- **通信**：RESTful API (HTTP/JSON)
- **部署**：前后端独立部署

### 代理服务器功能

- **CORS处理**：解决跨域问题
- **API代理**：转发请求到Polymarket API
- **错误处理**：统一错误响应格式
- **请求限制**：防止API滥用

## 注意事项

- **API调用频率限制**：注意 Polymarket API 的调用频率
- **时区处理**：确保时间格式和时区处理正确
- **错误处理**：妥善处理网络错误和API异常
- **数据准确性**：验证筛选结果的准确性
- **服务器状态**：确保后端代理服务器正常运行

## 许可证

MIT License
