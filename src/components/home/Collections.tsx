import React from 'react';
import { List, Card } from 'antd';

// 模拟收藏数据
const mockCollections = [
  {
    id: 1,
    title: 'React 官方文档',
    description: 'React 官方文档的精华部分',
    url: 'https://react.dev',
  },
  {
    id: 2,
    title: 'Ant Design 组件库',
    description: 'Ant Design 的常用组件示例',
    url: 'https://ant.design',
  },
  {
    id: 3,
    title: 'Vite 快速入门',
    description: 'Vite 构建工具的使用指南',
    url: 'https://vitejs.dev',
  },
];

export default function Collections() {
  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ fontSize: 24, marginBottom: 16 }}>我的收藏</h1>
      <List
        grid={{ gutter: 16, column: 3 }}
        dataSource={mockCollections}
        renderItem={(item) => (
          <List.Item>
            <Card
              title={item.title}
              extra={<a href={item.url}>查看</a>}
            >
              {item.description}
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
}