<template>
  <el-container style="height: 100vh">
    <!-- 侧边栏 -->
    <el-aside width="200px" style="background-color: #334455; color: white;">
      <div style="padding: 20px; font-size: 18px; font-weight: bold; color: #fff;">
        🌿 中药管理系统
      </div>
      <el-menu
        background-color="#334455"
        text-color="#fff"
        active-text-color="#ffd04b"
        router
        :default-active="$route.path"
        class="el-menu-vertical"
      >
        <el-menu-item index="/herbs">
          <el-icon><Collection /></el-icon>
          <span>中药管理</span>
        </el-menu-item>
        <el-menu-item index="/symptoms">
          <el-icon><Connection /></el-icon>
          <span>症状-中药配伍</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <!-- 主内容区 -->
    <el-container>
      <!-- 顶部导航栏 -->
      <el-header style="background-color: #f5f7fa; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <strong>{{ $route.meta.title || '控制台' }}</strong>
        </div>
        <div>
          <span style="margin-right: 15px;">欢迎，{{ username }}</span>
          <el-button type="danger" size="small" @click="handleLogout">退出登录</el-button>
        </div>
      </el-header>

      <!-- 路由视图 -->
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Collection, Connection } from '@element-plus/icons-vue'

const router = useRouter()
const username = ref('')

// 从 localStorage 获取用户名（登录时保存）
onMounted(() => {
  const user = localStorage.getItem('username')
  if (user) {
    username.value = user
  } else {
    // 如果没有登录信息，跳转到登录页
    router.push('/login')
  }
})

const handleLogout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('username')
  router.push('/login')
}
</script>

<style scoped>
.el-header {
  border-bottom: 1px solid #e6e6e6;
}
.el-aside {
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
}
.el-main {
  margin-left: 200px;
  padding: 20px;
}
</style>