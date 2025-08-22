import React, { useState, useCallback } from 'react';
import { Layout, Typography, message } from 'antd';
import FilterPanel from './components/FilterPanel';
import MarketList from './components/MarketList';
import { FilterOptions, Market, MarketDisplay } from './types/market';
import { fetchMarkets, filterMarkets } from './services/api';
import { formatMarketForDisplay } from './utils/formatters';

const { Header, Content } = Layout;
const { Title } = Typography;

const App: React.FC = () => {
  const [markets, setMarkets] = useState<MarketDisplay[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();

  const handleFilter = useCallback(async (options: FilterOptions) => {
    setLoading(true);
    setError(undefined);
    
    try {
      // 获取市场数据
      const rawMarkets = await fetchMarkets(options);
      
      // 筛选市场
      const filteredMarkets = filterMarkets(rawMarkets, options);
      
      // 格式化显示数据
      const displayMarkets = filteredMarkets.map(formatMarketForDisplay);
      
      setMarkets(displayMarkets);
      
      if (displayMarkets.length === 0) {
        message.info('没有找到符合条件的市场');
      } else {
        message.success(`找到 ${displayMarkets.length} 个符合条件的市场`);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '未知错误';
      setError(errorMessage);
      message.error('筛选失败: ' + errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <Layout>
      <Header style={{ 
        background: '#fff', 
        padding: '0 24px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <Title level={3} style={{ margin: '16px 0', color: '#1890ff' }}>
          Polymarket 市场筛选工具
        </Title>
      </Header>
      
      <Content style={{ padding: '8px', width: '100%' }}>
        <FilterPanel onFilter={handleFilter} loading={loading} />
        <MarketList markets={markets} loading={loading} error={error} />
      </Content>
    </Layout>
  );
};

export default App;
