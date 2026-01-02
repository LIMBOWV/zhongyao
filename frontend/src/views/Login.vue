<template>
  <div style="display: flex; justify-content: center; align-items: center; height: 100vh; background-color: #f5f7fa;">
    <el-card style="width: 400px; padding: 30px;">
      <h2 style="text-align: center; margin-bottom: 24px;">🌿 中药管理系统</h2>
      <el-form :model="form" :rules="rules" ref="loginFormRef" label-width="80px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="请输入密码"
            show-password
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleLogin" style="width: 100%;">登录</el-button>
          <p style="text-align: center; margin-top: 15px;">
            还没有账号？<router-link to="/register">立即注册</router-link>
          </p>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/api'
import { ElMessage } from 'element-plus' // ✅ 显式导入 ElMessage

// 表单数据
const form = ref({
  username: '',
  password: ''
})

// 表单验证规则
const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码至少6位', trigger: 'blur' }
  ]
}

const router = useRouter()
const loginFormRef = ref()

const handleLogin = async () => {
  // 先触发表单验证
  if (!loginFormRef.value) return
  await loginFormRef.value.validate((valid) => {
    if (valid) {
      performLogin()
    }
  })
}

const performLogin = async () => {
  try {
    const res = await api.post('/auth/login', form.value)

    // 安全获取 token 和 username
    const token = res.data.token || res.data.data?.token
    const username = res.data.username || res.data.data?.username

    // 保存到 localStorage
    localStorage.setItem('token', token)
    localStorage.setItem('username', username)

    // 提示成功
    ElMessage.success('登录成功！')

    // 跳转页面
    router.push('/herbs')
  } catch (error) {
    console.error('登录失败：', error)

    let errorMsg = '登录失败，请检查用户名或密码'

    if (error.response && error.response.data?.error) {
      errorMsg = error.response.data.error
    } else if (error.request) {
      errorMsg = '无法连接服务器，请检查后端是否运行'
    }

    ElMessage.error(errorMsg)
  }
}
</script>

<style scoped>
/* 可选：美化链接 */
a {
  color: #409eff;
  text-decoration: none;
}
a:hover {
  text-decoration: underline;
}
</style>
