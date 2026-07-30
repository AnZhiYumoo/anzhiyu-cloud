<script setup lang="ts">
import { cityList } from '@/mock/city'
</script>

<template>
  <section class="hot-city">
    <div class="title">热门城市</div>

    <div class="cities">
      <div v-for="city in cityList" :key="city.id" class="city-card">
        <h3>
          {{ city.name }}
        </h3>

        <p>
          企业数量：

          {{ city.companyCount }}
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.hot-city {
  padding: 40px 60px;
}

.title {
  font-size: 28px;

  font-weight: 700;

  margin-bottom: 20px;
}

.cities {
  display: flex;

  gap: 20px;
}

.city-card {
  width: 200px;

  padding: 20px;

  border-radius: 12px;

  background: white;

  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);

  h3 {
    margin: 0;
  }

  p {
    color: #666;
  }
}
</style>
