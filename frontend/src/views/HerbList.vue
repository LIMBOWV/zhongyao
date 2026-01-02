<!--herbList.vue-->
<template>
  <div style="padding: 20px">
    <h2>中药入库管理</h2>
    <el-button type="primary" @click="dialogVisible = true" style="margin-bottom:10px">新增中药</el-button>

    <el-table :data="herbs" border>
      <el-table-column prop="name" label="名称" />
      <el-table-column prop="latin_name" label="拉丁名" />
      <el-table-column prop="origin" label="产地" />
      <el-table-column label="操作" width="180">
        <template #default="{ row }">
          <el-button size="small" @click="editHerb(row)">编辑</el-button>
          <el-button size="small" type="danger" @click="deleteHerb(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 新增/编辑弹窗 -->
    <el-dialog :title="editingId ? '编辑中药' : '新增中药'" v-model="dialogVisible">
      <el-form :model="form" label-width="80px">
        <el-form-item label="名称">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="拉丁名">
          <el-input v-model="form.latin_name" />
        </el-form-item>
        <el-form-item label="产地">
          <el-input v-model="form.origin" />
        </el-form-item>
        <el-form-item label="性味归经">
          <el-input v-model="form.properties" type="textarea" />
        </el-form-item>
        <el-form-item label="功效">
          <el-input v-model="form.usage" type="textarea" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveHerb">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '@/api'
import { ElMessage } from 'element-plus'

const herbs = ref([])
const dialogVisible = ref(false)
const editingId = ref(null)
const form = ref({
  name: '',
  latin_name: '',
  origin: '',
  properties: '',
  usage: ''
})

const fetchHerbs = async () => {
  const res = await api.get('/herbs')
  herbs.value = res.data
}

const openForm = (herb = null) => {
  if (herb) {
    editingId.value = herb.id
    form.value = { ...herb }
  } else {
    editingId.value = null
    form.value = { name: '', latin_name: '', origin: '', properties: '', usage: '' }
  }
  dialogVisible.value = true
}

const saveHerb = async () => {
  try {
    if (editingId.value) {
      await api.put(`/herbs/${editingId.value}`, form.value)
    } else {
      await api.post('/herbs', form.value)
    }
    ElMessage.success('操作成功')
    dialogVisible.value = false
    fetchHerbs()
  } catch (err) {
    ElMessage.error('操作失败')
  }
}

const deleteHerb = async (id) => {
  try {
    await api.delete(`/herbs/${id}`)
    ElMessage.success('删除成功')
    fetchHerbs()
  } catch (err) {
    ElMessage.error('删除失败')
  }
}

const editHerb = (row) => openForm(row)

onMounted(() => {
  fetchHerbs()
})
</script>
