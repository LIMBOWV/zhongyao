// routes/herb-symptom.js
const express = require('express');
const HerbSymptom = require('../models/HerbSymptom');
const authenticate = require('../middleware/auth');

const router = express.Router();
router.use(authenticate);

router.get('/', async (req, res) => {
  try {
    const list = await HerbSymptom.getAllWithDetails();
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: '获取搭配失败' });
  }
});

router.post('/', async (req, res) => {
  try {
    await HerbSymptom.create(req.body);
    res.status(201).json({ message: '搭配添加成功' });
  } catch (err) {
    console.error('添加配伍失败：', err); // 打印错误（含SQL语句、字段问题）
    res.status(500).json({ error: '添加失败' });
  }
});

router.delete('/:herbId/:symptomId', async (req, res) => {
  try {
    await HerbSymptom.delete(req.params.herbId, req.params.symptomId);
    res.json({ message: '删除成功' });
  } catch (err) {
    res.status(500).json({ error: '删除失败' });
  }
});

module.exports = router;