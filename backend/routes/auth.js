const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
require('dotenv').config();

const router = express.Router();

// 注册
router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  try {
    const existing = await User.findByUsername(username);
    if (existing) return res.status(400).json({ error: '用户名已存在' });

    await User.register(username, password);
    res.status(201).json({ message: '注册成功' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: '服务器错误' });
  }
});

// 登录
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findByUsername(username);
    if (!user) return res.status(400).json({ error: '用户不存在' });

    const valid = await User.comparePassword(password, user.password);
    if (!valid) return res.status(400).json({ error: '密码错误' });

    const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, username: user.username });
  } catch (err) {
    res.status(500).json({ error: '登录失败' });
  }
});

module.exports = router;