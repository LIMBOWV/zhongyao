# 中药小程序 - 项目初始化指南

## 项目概述
这是一个中药查询系统的全栈应用，包含 Vue.js 前端和 Node.js/Express 后端。

## 环境要求
- Node.js 20.19.0 或更高版本
- MySQL 数据库
- npm 或 yarn

## 初始化步骤

### 1. 数据库设置
```bash
# 创建数据库
mysql -u root -p
CREATE DATABASE zhongyao;
USE zhongyao;
```

### 2. 后端初始化
```bash
cd backend

# 安装依赖
npm install

# 配置环境变量（编辑 .env 文件）
# 修改以下配置：
# - DB_HOST: 数据库主机
# - DB_USER: 数据库用户名
# - DB_PASS: 数据库密码
# - DB_NAME: 数据库名称
# - JWT_SECRET: JWT密钥

# 启动后端开发服务器
npm run dev
```

### 3. 前端初始化
```bash
cd frontend

# 安装依赖
npm install

# 配置环境变量（编辑 .env 文件）
# VITE_API_BASE_URL 应指向后端 API 地址

# 启动前端开发服务器
npm run dev
```

## 默认访问地址
- 前端: http://localhost:5173
- 后端 API: http://localhost:3001

## 主要功能
- 用户认证（注册/登录）
- 中药查询
- 症状查询
- 中药-症状关联

## 技术栈
- **前端**: Vue 3 + Vue Router + Axios + Element Plus + Vite
- **后端**: Express.js + MySQL2 + JWT + bcryptjs
- **其他**: CORS + Helmet + Morgan（日志）

## API 文档
详见各路由文件：
- `/backend/routes/auth.js` - 认证接口
- `/backend/routes/herbs.js` - 中药接口
- `/backend/routes/symptoms.js` - 症状接口
- `/backend/routes/herb-symptom.js` - 中药-症状关联接口

## 故障排除
- 确保 MySQL 服务正在运行
- 检查数据库连接配置
- 确保前后端端口配置正确
- 检查 CORS 配置是否允许跨域访问
