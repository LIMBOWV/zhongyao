//herb.js
const express = require('express');
const Herb = require('../models/Herb');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const router = express.Router();

// 验证 token 中间件
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: '未授权' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: '无效 token' });
  }
};

router.use(authenticate);

router.get('/', async (req, res) => {
  try {
    const herbs = await Herb.getAll();
    res.json(herbs);
  } catch (err) {
    res.status(500).json({ error: '获取中药列表失败' });
  }
});

router.post('/', async (req, res) => {
  try {
    const id = await Herb.create(req.body);
    res.status(201).json({ id });
  } catch (err) {
    res.status(500).json({ error: '添加失败' });
  }
});

router.put('/:id', async (req, res) => {
  try {
	// 打印接收的参数，查看是否缺失或格式异常
	console.log('接收的ID：', req.params.id);
	console.log('接收的表单数据：', req.body);
	
    await Herb.update(req.params.id, req.body);
    res.json({ message: '更新成功' });
  } catch (err) {
    console.error('更新中药失败：', err); // 打印错误信息（含SQL错误、字段问题等）
    res.status(500).json({ error: '更新失败' });
  }
});
router.delete('/:id', async (req, res) => {
  try {
    await Herb.delete(req.params.id);
    res.json({ message: '删除成功' });
  } catch (err) {
    res.status(500).json({ error: '删除失败' });
  }
});

module.exports = router;