import React, { useState } from 'react';
import { List, Empty, Spin, Alert, Table, Tag, Space, Typography, Button } from 'antd';
import { ClockCircleOutlined, FireOutlined, DollarOutlined, SortAscendingOutlined } from '@ant-design/icons';
import { MarketDisplay } from '../types/market';

const { Text } = Typography;

interface MarketListProps {
  markets: MarketDisplay[];
  loading: boolean;
  error?: string;
}

type SortField = 'timeRemaining' | 'volume' | 'liquidity' | 'competitive' | 'price' | 'volume24hr';
type SortOrder = 'ascend' | 'descend';

const MarketList: React.FC<MarketListProps> = ({ markets, loading, error }) => {
  const [sortField, setSortField] = useState<SortField>('timeRemaining');
  const [sortOrder, setSortOrder] = useState<SortOrder>('ascend');

  if (loading) {
    return (
      <div className="loading-container">
        <Spin size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <Alert
          message="加载失败"
          description={error}
          type="error"
          showIcon
        />
      </div>
    );
  }

  if (markets.length === 0) {
    return (
      <Empty
        description="暂无符合条件的市场"
        style={{ margin: '40px 0' }}
      />
    );
  }

  // 排序函数
  const sortMarkets = (data: MarketDisplay[]) => {
    return [...data].sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (sortField) {
        case 'timeRemaining':
          aValue = a.timeRemainingMinutes;
          bValue = b.timeRemainingMinutes;
          break;
        case 'volume':
          aValue = a.volume;
          bValue = b.volume;
          break;
        case 'liquidity':
          aValue = a.liquidity;
          bValue = b.liquidity;
          break;
        case 'competitive':
          aValue = a.competitive;
          bValue = b.competitive;
          break;
        case 'price':
          aValue = Math.max(...a.prices.map(p => p.rawPrice));
          bValue = Math.max(...b.prices.map(p => p.rawPrice));
          break;
        case 'volume24hr':
          aValue = a.volume24hr;
          bValue = b.volume24hr;
          break;
        default:
          return 0;
      }
      
      if (sortOrder === 'ascend') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'ascend' ? 'descend' : 'ascend');
    } else {
      setSortField(field);
      setSortOrder('ascend');
    }
  };

  const sortedMarkets = sortMarkets(markets);

  const columns = [
    {
      title: '问题',
      dataIndex: 'question',
      key: 'question',
      width: '35%',
      render: (text: string, record: MarketDisplay) => (
        <div>
          <div 
            style={{ 
              fontWeight: 500, 
              marginBottom: 4,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: '100%'
            }}
            title={text}
          >
            {text}
          </div>
          <Space size={4}>
            {record.statusTags.map((tag, index) => (
              <Tag key={index} color={tag.color}>
                {tag.label}
              </Tag>
            ))}
          </Space>
        </div>
      ),
    },
    {
      title: (
        <Button 
          type="text" 
          size="small" 
          onClick={() => handleSort('timeRemaining')}
          style={{ padding: 0, height: 'auto' }}
        >
          剩余时间
          {sortField === 'timeRemaining' && (
            <SortAscendingOutlined 
              style={{ 
                marginLeft: 4,
                transform: sortOrder === 'descend' ? 'rotate(180deg)' : 'none'
              }} 
            />
          )}
        </Button>
      ),
      dataIndex: 'timeRemaining',
      key: 'timeRemaining',
      width: '10%',
      render: (text: string) => (
        <div style={{ whiteSpace: 'nowrap', fontSize: '12px' }}>
          <ClockCircleOutlined style={{ marginRight: 2, color: '#1890ff' }} />
          {text}
        </div>
      ),
    },
    {
      title: (
        <Button 
          type="text" 
          size="small" 
          onClick={() => handleSort('price')}
          style={{ padding: 0, height: 'auto' }}
        >
          价格
          {sortField === 'price' && (
            <SortAscendingOutlined 
              style={{ 
                marginLeft: 4,
                transform: sortOrder === 'descend' ? 'rotate(180deg)' : 'none'
              }} 
            />
          )}
        </Button>
      ),
      dataIndex: 'prices',
      key: 'prices',
      width: '12%',
      render: (prices: any[]) => (
        <div style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}>
          {prices.map((price, index) => (
            <Tag 
              key={index} 
              color={price.rawPrice > 0.5 ? 'green' : 'red'}
              style={{ marginRight: 2, marginBottom: 2 }}
            >
              {price.outcome}: {price.price}
            </Tag>
          ))}
        </div>
      ),
    },
    {
      title: (
        <Button 
          type="text" 
          size="small" 
          onClick={() => handleSort('volume')}
          style={{ padding: 0, height: 'auto' }}
        >
          交易量
          {sortField === 'volume' && (
            <SortAscendingOutlined 
              style={{ 
                marginLeft: 4,
                transform: sortOrder === 'descend' ? 'rotate(180deg)' : 'none'
              }} 
            />
          )}
        </Button>
      ),
      dataIndex: 'volumeFormatted',
      key: 'volume',
      width: '8%',
      render: (text: string, record: MarketDisplay) => (
        <div style={{ whiteSpace: 'nowrap' }}>
          <div style={{ fontWeight: 500, fontSize: '12px' }}>{text}</div>
          <div style={{ fontSize: '10px', color: '#8c8c8c' }}>
            24h: {record.volume24hrFormatted}
          </div>
        </div>
      ),
    },
    {
      title: (
        <Button 
          type="text" 
          size="small" 
          onClick={() => handleSort('liquidity')}
          style={{ padding: 0, height: 'auto' }}
        >
          流动性
          {sortField === 'liquidity' && (
            <SortAscendingOutlined 
              style={{ 
                marginLeft: 4,
                transform: sortOrder === 'descend' ? 'rotate(180deg)' : 'none'
              }} 
            />
          )}
        </Button>
      ),
      dataIndex: 'liquidityFormatted',
      key: 'liquidity',
      width: '8%',
    },
    {
      title: (
        <Button 
          type="text" 
          size="small" 
          onClick={() => handleSort('competitive')}
          style={{ padding: 0, height: 'auto' }}
        >
          竞争指数
          {sortField === 'competitive' && (
            <SortAscendingOutlined 
              style={{ 
                marginLeft: 4,
                transform: sortOrder === 'descend' ? 'rotate(180deg)' : 'none'
              }} 
            />
          )}
        </Button>
      ),
      dataIndex: 'competitiveFormatted',
      key: 'competitive',
      width: '8%',
      render: (text: string) => (
        <div style={{ whiteSpace: 'nowrap', fontSize: '12px' }}>
          <FireOutlined style={{ color: '#fa8c16', marginRight: 2 }} />
          {text}
        </div>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: '6%',
      render: (text: string, record: MarketDisplay) => (
        <Button 
          type="link" 
          size="small"
          onClick={() => window.open(`https://polymarket.com/market/${record.slug}`, '_blank')}
        >
          查看
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: '8px' }}>
      <Table
        columns={columns}
        dataSource={sortedMarkets}
        rowKey="id"
        pagination={false}
        size="small"
        scroll={{ x: 1200 }}
        className="market-table"
      />
    </div>
  );
};

export default MarketList;
