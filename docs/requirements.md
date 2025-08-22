# Polymarket 市场筛选工具需求文档

## 项目目标

开发一个前端网页应用，用于筛选和展示 Polymarket 平台上符合条件的预测市场，帮助用户快速发现投资机会。

## 核心功能需求

### 1. 筛选参数配置
用户可以通过前端界面配置以下筛选参数：

- **时间范围参数 (n)**：
  - 含义：查询将在未来 n 小时内结束的市场
  - 默认值：4小时
  - 单位：小时
  - 建议范围：1-24小时

- **价格阈值参数 (b)**：
  - 含义：筛选 outcomePrices 中存在大于 b 的市场
  - 默认值：0.9
  - 单位：概率值（0-1之间）
  - 建议范围：0.5-0.99

### 2. 数据获取与处理

#### API 调用逻辑
- **基础 URL**：`https://gamma-api.polymarket.com/markets`
- **查询参数**：
  - `end_date_min`：当前时间（ISO 8601格式）
  - `end_date_max`：当前时间 + n小时（ISO 8601格式）
  - `closed`：false（只查询未关闭的市场）
  - `limit`：100（限制返回结果数量）

#### 数据筛选逻辑
1. **时间筛选**：获取 `endDate` 在当前时间到当前时间+n小时范围内的市场
2. **状态筛选**：只保留 `closed=false` 的活跃市场
3. **价格筛选**：
   - 解析 `outcomePrices` 字段（JSON字符串格式，如 `["0.785", "0.215"]`）
   - 将字符串数组转换为数字数组
   - 检查是否存在任何价格大于阈值 b 的选项
4. **数据排序**：按 `competitive`（竞争指数）降序排列，优先显示竞争激烈的市场
5. **返回结果**：包含关键字段的筛选后市场列表

#### 筛选示例
```javascript
// 筛选逻辑示例
const filteredMarkets = markets.filter(market => {
  // 时间筛选
  const endTime = new Date(market.endDate);
  const now = new Date();
  const maxTime = new Date(now.getTime() + n * 60 * 60 * 1000);
  
  if (endTime < now || endTime > maxTime) return false;
  
  // 状态筛选
  if (market.closed) return false;
  
  // 价格筛选
  const prices = JSON.parse(market.outcomePrices).map(Number);
  return prices.some(price => price > b);
});

// 按竞争指数排序
filteredMarkets.sort((a, b) => b.competitive - a.competitive);
```

### 3. 前端界面需求

#### 主要组件
1. **参数配置区域**：
   - 时间范围输入框（带默认值4）
   - 价格阈值输入框（带默认值0.9）
   - 筛选按钮
   - 重置按钮

2. **结果展示区域**：
   - 市场列表（卡片形式）
   - 每个市场显示的关键信息：
     - 问题标题、市场ID、结束时间倒计时
     - 交易量、流动性、24小时交易量（格式化显示）
     - 选项名称和价格（百分比格式）
     - 竞争指数、价差、最佳买卖价
     - 市场状态标签（新市场、推荐、热门等）

3. **交互功能**：
   - 点击市场标题跳转到 Polymarket 对应页面
   - 实时数据刷新（可选）
   - 结果排序功能（按时间、交易量、流动性等）

### 4. 技术实现要求

#### 前端技术栈建议
- **框架**：React/Vue.js + TypeScript
- **UI库**：Ant Design/Element Plus/Tailwind CSS
- **状态管理**：React Context/Vuex/Pinia
- **HTTP客户端**：Axios/Fetch API

#### 后端/API处理
- **数据获取**：前端直接调用 Polymarket API（CORS允许的情况下）
- **数据处理**：前端进行数据筛选和格式化
- **缓存策略**：考虑实现简单的本地缓存，避免频繁API调用

#### 部署要求
- **静态部署**：支持 GitHub Pages/Vercel/Netlify 等静态托管
- **响应式设计**：支持桌面端和移动端访问
- **性能优化**：合理的加载状态和错误处理

### 5. 数据结构分析

基于提供的 `markets_filter.json` 示例，完整的字段结构如下：

```typescript
interface Market {
  // 基础信息
  id: string;                    // 市场唯一标识
  question: string;              // 市场问题标题
  slug: string;                  // URL友好的标识符
  
  // 时间信息
  endDate: string;               // 结束时间（ISO格式）
  
  // 市场选项
  outcomes: string;              // 选项名称JSON字符串，如 ["Up", "Down"]
  outcomePrices: string;         // 选项价格JSON字符串，如 ["0.785", "0.215"]
  
  // 交易数据（数值格式）
  volumeNum: number;             // 总交易量
  liquidityNum: number;          // 流动性
  volume24hr: number;            // 24小时交易量
  
  // 市场状态
  active: boolean;               // 是否活跃
  closed: boolean;               // 是否关闭
  new: boolean;                  // 是否新市场
  featured: boolean;             // 是否推荐
  
  // 交易指标
  competitive: number;           // 竞争指数（0-1）
  spread: number;                // 价差
  lastTradePrice: number;        // 最后交易价格
  bestBid: number;               // 最佳买价
  bestAsk: number;               // 最佳卖价
  
  // 其他信息
  image?: string;                // 市场图片
  description?: string;          // 市场描述
  restricted: boolean;           // 是否受限
}
```

#### 关键字段说明
- **筛选核心字段**：`outcomePrices`（JSON字符串格式的价格数组）
- **时间筛选字段**：`endDate`（ISO 8601格式）
- **状态筛选字段**：`closed`（布尔值）
- **展示重要字段**：`question`、`volumeNum`、`liquidityNum`、`competitive`
- **链接生成字段**：`slug`（用于生成Polymarket链接）

### 6. 用户体验优化

#### 界面设计原则
- **简洁明了**：突出重要信息，减少视觉干扰
- **快速响应**：优化加载速度，提供加载状态反馈
- **易于操作**：直观的参数配置和结果浏览
- **响应式设计**：支持桌面端和移动端访问

### 7. 开发优先级

#### 第一阶段（MVP）
1. 基础参数配置界面
2. API数据获取和筛选
3. 简单的结果展示
4. 跳转到 Polymarket 链接

#### 第二阶段（增强）
1. 数据格式化显示（交易量、价格、时间、竞争指数）
2. 多维度筛选（交易量、流动性、竞争指数）
3. 市场状态可视化（标签、颜色编码）
4. 排序功能（按时间、交易量、流动性等）

#### 第三阶段（高级功能）
1. 智能推荐和提醒系统
2. 数据导出功能（CSV/JSON格式）
3. 收藏夹和历史记录
4. 数据可视化图表

### 8. 注意事项

#### 技术注意事项
- **API限制**：注意 Polymarket API 的调用频率限制
- **数据准确性**：确保时间格式和时区处理正确
- **错误处理**：妥善处理网络错误和API异常
- **隐私保护**：不收集用户个人信息，所有数据仅用于展示

#### 数据格式处理
- **JSON解析**：`outcomePrices` 和 `outcomes` 字段是JSON字符串，需要解析为数组
- **数值转换**：优先使用 `volumeNum`、`liquidityNum` 等数值字段，避免字符串转换
- **时间处理**：`endDate` 是ISO 8601格式，需要转换为本地时间显示
- **价格格式化**：价格数据需要格式化为百分比或小数形式显示

#### 筛选逻辑优化
- **竞争指数**：使用 `competitive` 字段进行排序，优先显示竞争激烈的市场
- **时间范围**：确保时间筛选逻辑正确处理时区问题
- **价格阈值**：考虑添加最小价格阈值，避免筛选出价格过低的选项

## 开发参考

### Shell 命令示例
```bash
# 获取市场数据
curl "https://gamma-api.polymarket.com/markets\
?end_date_min=2025-08-22T2:26:31Z\
&end_date_max=2025-08-22T6:26:31Z\
&closed=false\
&limit=100" > markets_filter.json

# 筛选符合条件的市场
cat markets_filter.json | jq ".[] | select((.outcomePrices | fromjson | map(tonumber) | any(. > 0.9))) | {id, question, outcomePrices, volume}"
```

### Polymarket 链接格式
- 市场详情页：`https://polymarket.com/event/{slug}`
- 示例：`https://polymarket.com/event/bitcoin-up-or-down-august-21-10pm-et`

## 功能优化说明

### 数据展示优化
- **智能格式化**：交易量显示为K/M单位，价格显示为百分比，时间显示为倒计时
- **状态可视化**：使用标签、颜色和图标区分市场状态和热度
- **信息分层**：将市场信息分为基础信息、交易数据、价格信息、市场指标四个层次

### 筛选功能增强
- **多维度筛选**：支持交易量、流动性、竞争指数、市场类型等筛选条件
- **智能推荐**：基于竞争指数、交易量和流动性推荐热门市场
- **排序功能**：支持按时间、交易量、流动性、竞争指数等排序

### 用户体验优化
- **响应式设计**：支持桌面端和移动端访问，优化触摸操作
- **加载优化**：使用骨架屏、渐进加载、友好的错误提示
- **个性化功能**：收藏夹、历史记录、数据导出、主题切换 