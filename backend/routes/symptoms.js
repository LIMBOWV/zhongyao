// routes/symptoms.js
const express = require('express');
const Symptom = require('../models/Symptom');
const authenticate = require('../middleware/auth'); // 建议抽离 auth 中间件

const router = express.Router();
router.use(authenticate);

router.get('/', async (req, res) => {
  try {
    const list = await Symptom.getAll();
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: '获取症状列表失败' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, description } = req.body;
    await Symptom.create(name, description);
    res.status(201).json({ message: '症状添加成功' });
  } catch (err) {
    res.status(500).json({ error: '添加失败' });
  }
});

module.exports = router;