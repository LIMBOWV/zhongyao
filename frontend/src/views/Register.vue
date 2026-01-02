<template>
  <div style="max-width: 400px; margin: 100px auto">
    <el-card shadow="always">
      <h2 style="text-align:center">注册</h2>
      <el-form @submit.prevent="register">
        <el-form-item label="用户名">
          <el-input v-model="form.username" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" />
        </el-form-item>
        <el-button type="primary" native-type="submit" style="width:100%">注册</el-button>
        <p style="text-align:center; margin-top:10px">
          已有账号？<router-link to="/login">立即登录</router-link>
        </p>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/api'
import { ElMessage } from 'element-plus'

const form = ref({ username: '', password: '' })
const router = useRouter()

const register = async () => {
  try {
    await api.post('/auth/register', form.value)
    ElMessage.success('注册成功，请登录')
    router.push('/login')
  } catch (err) {
    ElMessage.error(err.response?.data?.error || '注册失败')
  }
}
</script>