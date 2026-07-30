<script setup lang="ts"></script>

<template>
  <header class="home-header">
    <div class="logo">
      <span class="brand"> 安知鱼云 </span>

      <span class="product"> 云企图谱 </span>
    </div>

    <nav>
      <a> 首页 </a>

      <a> 企业探索 </a>

      <a> 关于 </a>
    </nav>
  </header>
</template>

<style scoped lang="scss">
.home-header {
  height: 64px;

  display: flex;

  align-items: center;

  justify-content: space-between;

  padding: 0 60px;
}

.logo {
  display: flex;

  align-items: center;

  gap: 12px;

  .brand {
    font-size: 22px;

    font-weight: 700;
  }

  .product {
    color: #666;
  }
}

nav {
  display: flex;

  gap: 30px;

  a {
    cursor: pointer;

    color: #333;
  }
}
</style>
