import React from 'react';
import { Card, Form, InputNumber, Select, Button, Space, Row, Col } from 'antd';
import { FilterOptions } from '../types/market';

interface FilterPanelProps {
  onFilter: (options: FilterOptions) => void;
  loading: boolean;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ onFilter, loading }) => {
  const [form] = Form.useForm();

  const handleFilter = (values: any) => {
    const options: FilterOptions = {
      timeRange: values.timeRange || 4,
      priceThreshold: values.priceThreshold || 0.9,
      minVolume: values.minVolume,
      minLiquidity: values.minLiquidity,
      competitiveRange: values.competitiveRange,
      marketType: values.marketType || 'all'
    };
    onFilter(options);
  };

  const handleReset = () => {
    form.resetFields();
    onFilter({
      timeRange: 4,
      priceThreshold: 0.9,
      marketType: 'all'
    });
  };

  return (
    <Card title="筛选条件" style={{ marginBottom: 8 }}>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFilter}
        initialValues={{
          timeRange: 4,
          priceThreshold: 0.9,
          marketType: 'all'
        }}
      >
        <Row gutter={16}>
          <Col xs={24} sm={12} md={6}>
            <Form.Item
              label="时间范围（小时）"
              name="timeRange"
              rules={[{ required: true, message: '请输入时间范围' }]}
            >
              <InputNumber
                min={1}
                max={24}
                placeholder="4"
                style={{ width: '100%' }}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Form.Item
              label="价格阈值"
              name="priceThreshold"
              rules={[{ required: true, message: '请输入价格阈值' }]}
            >
              <InputNumber
                min={0.1}
                max={0.99}
                step={0.01}
                placeholder="0.9"
                style={{ width: '100%' }}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Form.Item
              label="最小交易量"
              name="minVolume"
            >
              <InputNumber
                min={0}
                placeholder="可选"
                style={{ width: '100%' }}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Form.Item
              label="最小流动性"
              name="minLiquidity"
            >
              <InputNumber
                min={0}
                placeholder="可选"
                style={{ width: '100%' }}
              />
            </Form.Item>
          </Col>
        </Row>
        
        <Row gutter={16}>
          <Col xs={24} sm={12} md={6}>
            <Form.Item
              label="市场类型"
              name="marketType"
            >
              <Select>
                <Select.Option value="all">全部市场</Select.Option>
                <Select.Option value="new">新市场</Select.Option>
                <Select.Option value="featured">推荐市场</Select.Option>
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Form.Item
              label="竞争指数范围"
              name="competitiveRange"
            >
              <Select placeholder="可选" allowClear>
                <Select.Option value={[0.8, 1.0]}>高竞争 (80%-100%)</Select.Option>
                <Select.Option value={[0.6, 0.8]}>中竞争 (60%-80%)</Select.Option>
                <Select.Option value={[0.4, 0.6]}>低竞争 (40%-60%)</Select.Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" loading={loading}>
              筛选
            </Button>
            <Button onClick={handleReset}>
              重置
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FilterPanel;
