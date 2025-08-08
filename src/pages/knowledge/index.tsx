import React, { useState } from 'react';
import './knowledge.css';

// 定义文档树节点接口
interface DocNode {
  id: string;
  title: string;
  type: 'folder' | 'file';
  children?: DocNode[];
  content?: string;
}

// Mock数据
const mockDocTree: DocNode[] = [
  {
    id: '1',
    title: '项目文档',
    type: 'folder',
    children: [
      {
        id: '1-1',
        title: '技术文档',
        type: 'folder',
        children: [
          {
            id: '1-1-1',
            title: 'API文档',
            type: 'file',
            content: '# API文档\n\n## 概述\n\n这是项目的API文档，包含了所有的接口信息。\n\n## 用户接口\n\n### 获取用户信息\n\n```javascript\nGET /api/user/{id}\n```\n\n### 创建用户\n\n```javascript\nPOST /api/user\nContent-Type: application/json\n\n{\n  "name": "用户名",\n  "email": "user@example.com"\n}\n```'
          },
          {
            id: '1-1-2',
            title: '数据库设计',
            type: 'file',
            content: '# 数据库设计\n\n## 用户表 (users)\n\n| 字段名 | 类型 | 说明 |\n|--------|------|------|\n| id | int | 主键 |\n| name | varchar(50) | 用户名 |\n| email | varchar(100) | 邮箱 |\n| created_at | timestamp | 创建时间 |\n\n## 文档表 (documents)\n\n| 字段名 | 类型 | 说明 |\n|--------|------|------|\n| id | int | 主键 |\n| title | varchar(200) | 文档标题 |\n| content | text | 文档内容 |\n| user_id | int | 创建者ID |\n| created_at | timestamp | 创建时间 |'
          }
        ]
      },
      {
        id: '1-2',
        title: '产品文档',
        type: 'folder',
        children: [
          {
            id: '1-2-1',
            title: '产品需求文档',
            type: 'file',
            content: '# 产品需求文档\n\n## 产品概述\n\n这是一个知识管理平台，旨在帮助用户更好地组织和分享知识。\n\n## 核心功能\n\n1. **文档管理**\n   - 支持Markdown格式\n   - 树形目录结构\n   - 实时编辑\n\n2. **协作功能**\n   - 多人实时编辑\n   - 评论系统\n   - 版本控制\n\n3. **搜索功能**\n   - 全文搜索\n   - 标签分类\n   - 智能推荐'
          },
          {
            id: '1-2-2',
            title: '用户界面设计',
            type: 'file',
            content: '# 用户界面设计\n\n## 设计原则\n\n- **简洁性**: 界面简洁明了，减少用户认知负担\n- **一致性**: 保持设计风格的一致性\n- **可用性**: 注重用户体验，操作简单直观\n\n## 色彩方案\n\n- 主色调: #1890ff (蓝色)\n- 辅助色: #52c41a (绿色)\n- 警告色: #faad14 (橙色)\n- 错误色: #f5222d (红色)\n\n## 布局设计\n\n- 左侧: 树形目录导航\n- 右侧: 文档内容区域\n- 顶部: 工具栏和搜索框\n- 底部: 状态栏'
          }
        ]
      }
    ]
  },
  {
    id: '2',
    title: '个人笔记',
    type: 'folder',
    children: [
      {
        id: '2-1',
        title: '学习笔记',
        type: 'file',
        content: '# 学习笔记\n\n## React学习\n\n### 组件生命周期\n\n1. **挂载阶段**\n   - constructor()\n   - getDerivedStateFromProps()\n   - render()\n   - componentDidMount()\n\n2. **更新阶段**\n   - getDerivedStateFromProps()\n   - shouldComponentUpdate()\n   - render()\n   - getSnapshotBeforeUpdate()\n   - componentDidUpdate()\n\n3. **卸载阶段**\n   - componentWillUnmount()\n\n### Hooks使用\n\n```javascript\nimport React, { useState, useEffect } from \'react\';\n\nfunction Example() {\n  const [count, setCount] = useState(0);\n  \n  useEffect(() => {\n    document.title = `You clicked ${count} times`;\n  });\n  \n  return (\n    <div>\n      <p>You clicked {count} times</p>\n      <button onClick={() => setCount(count + 1)}>\n        Click me\n      </button>\n    </div>\n  );\n}\n```'
      },
      {
        id: '2-2',
        title: '工作记录',
        type: 'file',
        content: '# 工作记录\n\n## 本周任务\n\n### 已完成\n- [x] 完成用户登录功能\n- [x] 实现文档编辑器\n- [x] 添加树形目录组件\n\n### 进行中\n- [ ] 优化搜索功能\n- [ ] 添加评论系统\n- [ ] 实现版本控制\n\n### 待开始\n- [ ] 移动端适配\n- [ ] 性能优化\n- [ ] 单元测试\n\n## 遇到的问题\n\n1. **状态管理复杂**\n   - 问题: 组件间状态传递复杂\n   - 解决: 使用Context API统一管理状态\n\n2. **样式冲突**\n   - 问题: CSS样式相互影响\n   - 解决: 使用CSS Modules隔离样式'
      }
    ]
  }
];

export function Knowledge() {
  const [selectedDoc, setSelectedDoc] = useState<DocNode | null>(null);
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['1', '2']));

  // 切换节点展开状态
  const toggleNode = (nodeId: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };

  // 渲染树形节点
  const renderTreeNode = (node: DocNode, level: number = 0) => {
    const isExpanded = expandedNodes.has(node.id);
    const hasChildren = node.children && node.children.length > 0;

    return (
      <div key={node.id} className="tree-node">
        <div 
          className={`tree-item ${selectedDoc?.id === node.id ? 'selected' : ''}`}
          style={{ paddingLeft: `${level * 20}px` }}
          onClick={() => {
            if (node.type === 'file') {
              setSelectedDoc(node);
            } else if (hasChildren) {
              toggleNode(node.id);
            }
          }}
        >
          <span className="tree-icon">
            {node.type === 'folder' ? (
              isExpanded ? '📂' : '📁'
            ) : (
              '📄'
            )}
          </span>
          <span className="tree-title">{node.title}</span>
        </div>
        {hasChildren && isExpanded && (
          <div className="tree-children">
            {node.children!.map(child => renderTreeNode(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  // 渲染文档内容
  const renderDocumentContent = () => {
    if (!selectedDoc) {
      return (
        <div className="empty-content">
          <div className="empty-icon">📝</div>
          <div className="empty-text">请选择左侧文档查看内容</div>
        </div>
      );
    }

    return (
      <div className="document-content">
        <div className="document-header">
          <h1>{selectedDoc.title}</h1>
        </div>
        <div className="document-body">
          <pre className="markdown-content">{selectedDoc.content}</pre>
        </div>
      </div>
    );
  };

  return (
    <div className="knowledge-page">
      <div className="knowledge-sidebar">
        <div className="sidebar-header">
          <h3>文档目录</h3>
        </div>
        <div className="sidebar-content">
          {mockDocTree.map(node => renderTreeNode(node))}
        </div>
      </div>
      <div className="knowledge-main">
        {renderDocumentContent()}
      </div>
    </div>
  );
}