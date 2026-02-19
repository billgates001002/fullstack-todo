const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());

// 内存数据库（简化版）
let todos = [];
let nextId = 1;

// API 路由

// 获取所有待办
app.get('/api/todos', (req, res) => {
  res.json(todos);
});

// 创建待办
app.post('/api/todos', (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: '标题不能为空' });
  }
  
  const todo = {
    id: nextId++,
    title,
    completed: false,
    created_at: new Date().toISOString()
  };
  
  todos.unshift(todo);
  res.status(201).json(todo);
});

// 更新待办
app.put('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;
  
  const todo = todos.find(t => t.id === parseInt(id));
  if (!todo) {
    return res.status(404).json({ error: '待办不存在' });
  }
  
  if (title !== undefined) todo.title = title;
  if (completed !== undefined) todo.completed = completed;
  
  res.json(todo);
});

// 删除待办
app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  const index = todos.findIndex(t => t.id === parseInt(id));
  
  if (index === -1) {
    return res.status(404).json({ error: '待办不存在' });
  }
  
  todos.splice(index, 1);
  res.json({ message: '删除成功' });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 后端服务运行在 http://localhost:${PORT}`);
  console.log(`📝 API 端点: http://localhost:${PORT}/api/todos`);
  console.log(`⚠️  注意：使用内存存储，重启后数据会丢失`);
});
