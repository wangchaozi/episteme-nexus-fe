import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Spin, message, Tree } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import type { GetProps, TreeDataNode } from 'antd';
import './knowledge-detail.css';

type DirectoryTreeProps = GetProps<typeof Tree.DirectoryTree>;

// 定义文档树节点接口
interface DocNode {
  id: string;
  title: string;
  type: 'folder' | 'file';
  children?: DocNode[];
  content?: string;
}

// 知识库数据映射
const knowledgeBaseData: Record<string, { name: string; docs: DocNode[] }> = {
  '1': {
    name: 'React开发知识库',
    docs: [
      {
        id: '1',
        title: 'React基础',
        type: 'folder',
        children: [
          {
            id: '1-1',
            title: '组件生命周期',
            type: 'file',
            content: '# React组件生命周期\n\n## 概述\n\nReact组件的生命周期可以分为三个阶段：挂载、更新和卸载。\n\n## 挂载阶段\n\n1. **constructor()**\n   - 初始化state\n   - 绑定事件处理函数\n\n2. **getDerivedStateFromProps()**\n   - 根据props更新state\n   - 返回新的state或null\n\n3. **render()**\n   - 渲染组件\n   - 返回React元素\n\n4. **componentDidMount()**\n   - 组件挂载完成\n   - 进行DOM操作、网络请求等\n\n## 更新阶段\n\n1. **getDerivedStateFromProps()**\n2. **shouldComponentUpdate()**\n3. **render()**\n4. **getSnapshotBeforeUpdate()**\n5. **componentDidUpdate()**\n\n## 卸载阶段\n\n1. **componentWillUnmount()**\n   - 清理定时器、事件监听等\n   - 取消网络请求'
          },
          {
            id: '1-2',
            title: 'Hooks使用',
            type: 'file',
            content: '# React Hooks\n\n## 基础Hooks\n\n### useState\n\n```javascript\nimport React, { useState } from \'react\';\n\nfunction Example() {\n  const [count, setCount] = useState(0);\n  \n  return (\n    <div>\n      <p>You clicked {count} times</p>\n      <button onClick={() => setCount(count + 1)}>\n        Click me\n      </button>\n    </div>\n  );\n}\n```\n\n### useEffect\n\n```javascript\nimport React, { useState, useEffect } from \'react\';\n\nfunction Example() {\n  const [count, setCount] = useState(0);\n  \n  useEffect(() => {\n    document.title = `You clicked ${count} times`;\n  }, [count]);\n  \n  return (\n    <div>\n      <p>You clicked {count} times</p>\n      <button onClick={() => setCount(count + 1)}>\n        Click me\n      </button>\n    </div>\n  );\n}\n```\n\n## 自定义Hooks\n\n```javascript\nfunction useCounter(initialValue = 0) {\n  const [count, setCount] = useState(initialValue);\n  \n  const increment = () => setCount(count + 1);\n  const decrement = () => setCount(count - 1);\n  const reset = () => setCount(initialValue);\n  \n  return { count, increment, decrement, reset };\n}\n```'
          }
        ]
      },
      {
        id: '2',
        title: '状态管理',
        type: 'folder',
        children: [
          {
            id: '2-1',
            title: 'Context API',
            type: 'file',
            content: '# React Context API\n\n## 概述\n\nContext API是React提供的一种在组件树中共享数据的方式，无需通过props层层传递。\n\n## 基本用法\n\n### 创建Context\n\n```javascript\nimport React, { createContext, useContext, useState } from \'react\';\n\nconst ThemeContext = createContext();\n\nfunction ThemeProvider({ children }) {\n  const [theme, setTheme] = useState(\'light\');\n  \n  return (\n    <ThemeContext.Provider value={{ theme, setTheme }}>\n      {children}\n    </ThemeContext.Provider>\n  );\n}\n```\n\n### 使用Context\n\n```javascript\nfunction ThemedButton() {\n  const { theme, setTheme } = useContext(ThemeContext);\n  \n  return (\n    <button\n      onClick={() => setTheme(theme === \'light\' ? \'dark\' : \'light\')}\n      style={{ background: theme === \'light\' ? \'#fff\' : \'#333\' }}\n    >\n      Current theme: {theme}\n    </button>\n  );\n}\n```\n\n## 最佳实践\n\n1. **避免过度使用**：Context适合全局状态，局部状态仍使用props\n2. **性能优化**：使用useMemo和useCallback优化性能\n3. **分离关注点**：为不同功能创建不同的Context'
          },
          {
            id: '2-2',
            title: 'Redux',
            type: 'file',
            content: '# Redux状态管理\n\n## 核心概念\n\n### Store\n\n```javascript\nimport { createStore } from \'redux\';\nimport rootReducer from \'./reducers\';\n\nconst store = createStore(rootReducer);\nexport default store;\n```\n\n### Action\n\n```javascript\nconst ADD_TODO = \'ADD_TODO\';\n\nconst addTodo = (text) => ({\n  type: ADD_TODO,\n  payload: {\n    id: Date.now(),\n    text,\n    completed: false\n  }\n});\n```\n\n### Reducer\n\n```javascript\nconst initialState = {\n  todos: [],\n  filter: \'all\'\n};\n\nfunction todoReducer(state = initialState, action) {\n  switch (action.type) {\n    case ADD_TODO:\n      return {\n        ...state,\n        todos: [...state.todos, action.payload]\n      };\n    default:\n      return state;\n  }\n}\n```\n\n## 使用React-Redux\n\n```javascript\nimport { Provider, useSelector, useDispatch } from \'react-redux\';\n\nfunction TodoList() {\n  const todos = useSelector(state => state.todos);\n  const dispatch = useDispatch();\n  \n  return (\n    <ul>\n      {todos.map(todo => (\n        <li key={todo.id}>{todo.text}</li>\n      ))}\n    </ul>\n  );\n}\n```'
          }
        ]
      }
    ]
  },
  '2': {
    name: 'Vue.js开发知识库',
    docs: [
      {
        id: '1',
        title: 'Vue基础',
        type: 'folder',
        children: [
          {
            id: '1-1',
            title: '组件系统',
            type: 'file',
            content: '# Vue组件系统\n\n## 组件注册\n\n### 全局注册\n\n```javascript\nVue.component(\'my-component\', {\n  template: \'<div>A custom component!</div>\'\n});\n```\n\n### 局部注册\n\n```javascript\nvar ComponentA = {\n  template: \'<div>Component A</div>\'\n};\n\nnew Vue({\n  components: {\n    \'component-a\': ComponentA\n  }\n});\n```\n\n## 组件通信\n\n### Props传递\n\n```javascript\nVue.component(\'child\', {\n  props: [\'message\'],\n  template: \'<span>{{ message }}</span>\'\n});\n\nVue.component(\'parent\', {\n  template: \'<div><child message="Hello!"></child></div>\'\n});\n```\n\n### 事件发射\n\n```javascript\nVue.component(\'child\', {\n  template: \'<button @click="$emit(\'my-event\')">Click me</button>\'\n});\n\nVue.component(\'parent\', {\n  template: \'<child @my-event="handleEvent"></child>\',\n  methods: {\n    handleEvent() {\n      console.log(\'Event received!\');\n    }\n  }\n});\n```'
          },
          {
            id: '1-2',
            title: '生命周期',
            type: 'file',
            content: '# Vue生命周期\n\n## 生命周期钩子\n\n### 创建阶段\n\n1. **beforeCreate**\n   - 实例初始化之后\n   - data和methods还未初始化\n\n2. **created**\n   - 实例创建完成\n   - data和methods已初始化\n   - 可以进行网络请求\n\n3. **beforeMount**\n   - 挂载开始之前\n   - template编译完成\n\n4. **mounted**\n   - 挂载完成\n   - DOM已渲染\n   - 可以进行DOM操作\n\n### 更新阶段\n\n1. **beforeUpdate**\n   - 数据更新时调用\n   - DOM还未更新\n\n2. **updated**\n   - DOM更新完成\n   - 避免在此钩子中修改数据\n\n### 销毁阶段\n\n1. **beforeDestroy**\n   - 实例销毁之前\n   - 清理定时器、事件监听\n\n2. **destroyed**\n   - 实例销毁完成\n\n## 使用示例\n\n```javascript\nnew Vue({\n  el: \'#app\',\n  data: {\n    message: \'Hello Vue!\'\n  },\n  beforeCreate() {\n    console.log(\'beforeCreate\');\n  },\n  created() {\n    console.log(\'created\');\n  },\n  mounted() {\n    console.log(\'mounted\');\n  }\n});\n```'
          }
        ]
      },
      {
        id: '2',
        title: 'Vuex状态管理',
        type: 'folder',
        children: [
          {
            id: '2-1',
            title: 'Store配置',
            type: 'file',
            content: '# Vuex Store配置\n\n## 基本结构\n\n```javascript\nimport Vue from \'vue\';\nimport Vuex from \'vuex\';\n\nVue.use(Vuex);\n\nconst store = new Vuex.Store({\n  state: {\n    count: 0\n  },\n  mutations: {\n    increment(state) {\n      state.count++;\n    }\n  },\n  actions: {\n    incrementAsync({ commit }) {\n      setTimeout(() => {\n        commit(\'increment\');\n      }, 1000);\n    }\n  },\n  getters: {\n    doubleCount: state => state.count * 2\n  }\n});\n\nexport default store;\n```\n\n## 模块化\n\n```javascript\nconst moduleA = {\n  state: { count: 0 },\n  mutations: {\n    increment(state) {\n      state.count++;\n    }\n  }\n};\n\nconst moduleB = {\n  state: { count: 0 },\n  mutations: {\n    increment(state) {\n      state.count++;\n    }\n  }\n};\n\nconst store = new Vuex.Store({\n  modules: {\n    a: moduleA,\n    b: moduleB\n  }\n});\n```'
          }
        ]
      }
    ]
  },
  '3': {
    name: 'Node.js后端知识库',
    docs: [
      {
        id: '1',
        title: 'Express框架',
        type: 'folder',
        children: [
          {
            id: '1-1',
            title: '路由配置',
            type: 'file',
            content: '# Express路由配置\n\n## 基本路由\n\n```javascript\nconst express = require(\'express\');\nconst app = express();\n\n// GET请求\napp.get(\'/\', (req, res) => {\n  res.send(\'Hello World!\');\n});\n\n// POST请求\napp.post(\'/users\', (req, res) => {\n  res.json({ message: \'User created\' });\n});\n\n// PUT请求\napp.put(\'/users/:id\', (req, res) => {\n  res.json({ message: \'User updated\' });\n});\n\n// DELETE请求\napp.delete(\'/users/:id\', (req, res) => {\n  res.json({ message: \'User deleted\' });\n});\n```\n\n## 路由模块化\n\n```javascript\n// routes/users.js\nconst express = require(\'express\');\nconst router = express.Router();\n\nrouter.get(\'/\', (req, res) => {\n  res.json({ users: [] });\n});\n\nrouter.post(\'/\', (req, res) => {\n  res.json({ message: \'User created\' });\n});\n\nmodule.exports = router;\n\n// app.js\nconst usersRouter = require(\'./routes/users\');\napp.use(\'/users\', usersRouter);\n```\n\n## 中间件\n\n```javascript\n// 自定义中间件\nconst logger = (req, res, next) => {\n  console.log(`${req.method} ${req.url}`);\n  next();\n};\n\napp.use(logger);\n\n// 内置中间件\napp.use(express.json());\napp.use(express.urlencoded({ extended: true }));\napp.use(express.static(\'public\'));\n```'
          },
          {
            id: '1-2',
            title: '数据库连接',
            type: 'file',
            content: '# Express数据库连接\n\n## MongoDB连接\n\n```javascript\nconst mongoose = require(\'mongoose\');\n\nmongoose.connect(\'mongodb://localhost:27017/myapp\', {\n  useNewUrlParser: true,\n  useUnifiedTopology: true\n});\n\nconst db = mongoose.connection;\ndb.on(\'error\', console.error.bind(console, \'connection error:\'));\ndb.once(\'open\', function() {\n  console.log(\'Connected to MongoDB\');\n});\n```\n\n## 模型定义\n\n```javascript\nconst mongoose = require(\'mongoose\');\n\nconst userSchema = new mongoose.Schema({\n  name: {\n    type: String,\n    required: true\n  },\n  email: {\n    type: String,\n    required: true,\n    unique: true\n  },\n  createdAt: {\n    type: Date,\n    default: Date.now\n  }\n});\n\nconst User = mongoose.model(\'User\', userSchema);\nmodule.exports = User;\n```\n\n## 数据库操作\n\n```javascript\n// 创建用户\napp.post(\'/users\', async (req, res) => {\n  try {\n    const user = new User(req.body);\n    await user.save();\n    res.status(201).json(user);\n  } catch (error) {\n    res.status(400).json({ error: error.message });\n  }\n});\n\n// 获取所有用户\napp.get(\'/users\', async (req, res) => {\n  try {\n    const users = await User.find();\n    res.json(users);\n  } catch (error) {\n    res.status(500).json({ error: error.message });\n  }\n});\n```'
          }
        ]
      }
    ]
  }
};

export default function KnowledgeDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedDoc, setSelectedDoc] = useState<DocNode | null>(null);
  const [loading, setLoading] = useState(true);
  const [knowledgeBase, setKnowledgeBase] = useState<{ name: string; docs: DocNode[] } | null>(null);
  const [treeData, setTreeData] = useState<TreeDataNode[]>([]);
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

  // 将DocNode转换为TreeDataNode
  const convertToTreeData = (docs: DocNode[]): TreeDataNode[] => {
    return docs.map(doc => ({
      title: doc.title,
      key: doc.id,
      isLeaf: doc.type === 'file',
      children: doc.children ? convertToTreeData(doc.children) : undefined
    }));
  };

  useEffect(() => {
    // 模拟API调用
    const fetchKnowledgeBase = async () => {
      setLoading(true);
      try {
        // 模拟网络延迟
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const data = knowledgeBaseData[id!];
        if (data) {
          setKnowledgeBase(data);
          // 转换数据格式
          const treeDataNodes = convertToTreeData(data.docs);
          setTreeData(treeDataNodes);
          // 默认展开第一级目录
          const firstLevelKeys = data.docs.map(doc => doc.id);
          setExpandedKeys(firstLevelKeys);
        } else {
          message.error('知识库不存在');
          navigate('/home/knowledge');
        }
      } catch (error) {
        message.error('加载知识库失败');
        navigate('/home/knowledge');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchKnowledgeBase();
    }
  }, [id, navigate]);

  // 根据key查找文档内容
  const findDocByKey = (docs: DocNode[], key: string): DocNode | null => {
    for (const doc of docs) {
      if (doc.id === key) {
        return doc;
      }
      if (doc.children) {
        const found = findDocByKey(doc.children, key);
        if (found) return found;
      }
    }
    return null;
  };

  // Tree事件处理
  const onSelect: DirectoryTreeProps['onSelect'] = (keys, info) => {
    if (keys.length > 0 && knowledgeBase) {
      const selectedKey = keys[0] as string;
      const doc = findDocByKey(knowledgeBase.docs, selectedKey);
      if (doc && doc.type === 'file') {
        setSelectedDoc(doc);
        setSelectedKeys(keys);
      }
    }
  };

  const onExpand: DirectoryTreeProps['onExpand'] = (keys, info) => {
    setExpandedKeys(keys);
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

  if (loading) {
    return (
      <div className="loading-container">
        <Spin size="large" />
        <div style={{ marginTop: 16 }}>加载知识库中...</div>
      </div>
    );
  }

  if (!knowledgeBase) {
    return null;
  }

  return (
    <div className="knowledge-detail-page">
      <div className="knowledge-detail-header">
        <Button 
          icon={<ArrowLeftOutlined />} 
          onClick={() => navigate('/home/knowledge')}
          style={{ marginRight: 16 }}
        >
          返回知识库列表
        </Button>
        <h2>{knowledgeBase.name}</h2>
      </div>
      <div className="knowledge-detail-content">
        <div className="knowledge-detail-sidebar">
          <div className="sidebar-header">
            <h3>文档目录</h3>
          </div>
          <div className="sidebar-content">
            <Tree.DirectoryTree
              multiple={false}
              defaultExpandAll
              onSelect={onSelect}
              onExpand={onExpand}
              treeData={treeData}
              selectedKeys={selectedKeys}
              expandedKeys={expandedKeys}
            />
          </div>
        </div>
        <div className="knowledge-detail-main">
          {renderDocumentContent()}
        </div>
      </div>
    </div>
  );
}
