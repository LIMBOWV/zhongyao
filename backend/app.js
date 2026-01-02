//app.js
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;
app.use(cors({
	origin: 'http://localhost:5173', // 你的前端地址
	credentials: true,
	methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
	allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

const authRoutes = require('./routes/auth');
const herbRoutes = require('./routes/herbs');
const symptomRoutes = require('./routes/symptoms');        // 症状 CRUD
const herbSymptomRoutes = require('./routes/herb-symptom'); // 搭配管理
app.use('/api/auth', authRoutes);
app.use('/api/herbs', herbRoutes);
app.use('/api/symptoms', symptomRoutes);
app.use('/api/herb-symptom', herbSymptomRoutes); // GET/POST/DELETE /herb-symptom

app.get('/', (req, res) => {
  res.send('中药管理系统 API 运行中...');
});
app.listen(PORT, () => {
  console.log(`✅ 后端服务运行在 http://localhost:${PORT}`);
});