<!-- SymptomList.vue（简化版） -->
<template>
  <div style="padding:20px">
    <h2>中药-症状配伍管理</h2>

    <!-- 新增配伍 -->
    <el-card style="margin-bottom:20px">
      <el-form :model="linkForm" label-width="80px" inline>
        <el-form-item label="症状">
          <el-select v-model="linkForm.symptom_id" placeholder="选择症状" filterable>
            <el-option v-for="s in symptoms" :key="s.id" :label="s.name" :value="s.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="中药">
          <el-select v-model="linkForm.herb_id" placeholder="选择中药" filterable>
            <el-option v-for="h in herbs" :key="h.id" :label="h.name" :value="h.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="配伍说明">
          <el-input v-model="linkForm.combination_notes" />
        </el-form-item>
        <el-button type="primary" @click="addLink">添加配伍</el-button>
      </el-form>
    </el-card>

    <!-- 配伍列表 -->
    <el-table :data="links" border>
      <el-table-column prop="symptom_name" label="症状" />
      <el-table-column prop="herb_name" label="中药" />
      <el-table-column prop="combination_notes" label="配伍说明" />
      <el-table-column label="操作" width="100">
        <template #default="{ row }">
          <el-button type="danger" size="small" @click="removeLink(row)">
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '@/api'
import { ElMessage } from 'element-plus'

const symptoms = ref([])
const herbs = ref([])
const links = ref([])
const linkForm = ref({
  symptom_id: null,
  herb_id: null,
  combination_notes: ''
})

const fetchSymptoms = () => api.get('/symptoms').then(res => symptoms.value = res.data)
const fetchHerbs = () => api.get('/herbs').then(res => herbs.value = res.data)
const fetchLinks = () => api.get('/herb-symptom').then(res => links.value = res.data)

const addLink = async () => {
  if (!linkForm.value.symptom_id || !linkForm.value.herb_id) {
    ElMessage.warning('请选择症状和中药');
    return;
  }
  try {
    await api.post('/herb-symptom', linkForm.value);
    ElMessage.success('添加成功');
    fetchLinks();
    // 重置表单
    linkForm.value = { symptom_id: null, herb_id: null, combination_notes: '' };
  } catch (err) {
    ElMessage.error('添加失败，请检查服务状态');
  }
};

const removeLink = async (row) => {
  // 确保ID是字符串类型，避免URL拼接异常
  const herbId = String(row.herb_id);
  const symptomId = String(row.symptom_id);
  await api.delete(`/herb-symptom/${herbId}/${symptomId}`);
  ElMessage.success('删除成功');
  fetchLinks();
};

onMounted(() => {
  fetchSymptoms()
  fetchHerbs()
  fetchLinks()
})
</script>
