# 中药小程序系统

一个帮助用户查询中药和症状的全栈应用。

## 📁 项目结构

```
zhongyao-system/
├── backend/          # 后端服务（Node.js + Express）
│   ├── app.js       # 主程序入口
│   ├── routes/      # API 路由（登录、中药、症状等）
│   ├── models/      # 数据库模型
│   └── .env         # 配置文件（数据库密码等）
│
└── frontend/         # 前端页面（Vue.js）
    ├── src/
    │   ├── views/   # 页面（登录、中药列表、症状列表等）
    │   ├── router/  # 路由配置
    │   └── api/     # 后端接口调用
    └── .env         # 前端配置
```

## 🚀 快速开始

### 1️⃣ 启动后端服务器
```bash
cd backend
npm run dev
```
启动成功后会显示：`Server running on port 3001`

### 2️⃣ 启动前端页面（新开一个终端）
```bash
cd frontend
npm run dev
```
启动成功后访问：http://localhost:5173

## ⚙️ 配置说明

### 后端配置（backend/.env）
```
DB_HOST=localhost      # 数据库地址
DB_USER=root          # 数据库用户名
DB_PASS=              # 数据库密码（改成你的密码）
DB_NAME=zhongyao      # 数据库名
```

### 前端配置（frontend/.env）
```
VITE_API_BASE_URL=http://localhost:3001  # 后端地址
```

## 📦 主要功能

- ✅ 用户注册和登录
- ✅ 查看中药列表
- ✅ 查看症状列表
- ✅ 中药和症状的关联查询

## 🛠 技术栈

**前端**：Vue 3 + Element Plus + Vite  
**后端**：Express + MySQL + JWT

## ⚠️ 注意事项

1. **node_modules** 文件夹是依赖包，不用看里面的文件
2. 先启动后端，再启动前端
3. 确保 MySQL 数据库已经安装并运行
4. 修改 `backend/.env` 里的数据库密码

## 📝 常见问题

**Q: 看到很多 README？**  
A: 那些是第三方库的说明文档，不用管！只看这个 README.md 就行。

**Q: 如何停止服务器？**  
A: 在终端按 `Ctrl + C`

**Q: 端口被占用怎么办？**  
A: 修改 `backend/.env` 里的 PORT 端口号
