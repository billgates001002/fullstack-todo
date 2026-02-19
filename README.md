# 全栈待办事项应用

一个简单的全栈项目示例，展示前后端分离架构。

## 技术栈

### 后端
- Node.js + Express
- SQLite 数据库
- RESTful API

### 前端
- React + Vite
- Axios（HTTP 客户端）
- CSS 样式

## 快速开始

### 1. 启动后端
```bash
cd backend
npm install
npm start
```
后端运行在 http://localhost:3000

### 2. 启动前端
```bash
cd frontend
npm install
npm run dev
```
前端运行在 http://localhost:5173

## API 接口

- `GET /api/todos` - 获取所有待办
- `POST /api/todos` - 创建待办
- `PUT /api/todos/:id` - 更新待办
- `DELETE /api/todos/:id` - 删除待办

## 功能特性

- ✅ 添加待办事项
- ✅ 标记完成/未完成
- ✅ 删除待办事项
- ✅ 数据持久化
- ✅ 响应式设计
