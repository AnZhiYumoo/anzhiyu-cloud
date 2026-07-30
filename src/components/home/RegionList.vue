<script setup lang="ts">
import { regionList } from '@/mock/region'
</script>

<template>
  <section class="region-list">
    <div class="title">开放区域</div>

    <div class="regions">
      <div
        v-for="region in regionList"
        :key="region.id"
        class="region-card"
        :class="{
          opened: region.opened,
        }"
      >
        <div class="name">
          {{ region.name }}
        </div>

        <div class="status">
          {{ region.opened ? '已发布' : '敬请期待' }}
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.region-list {
  padding: 40px 60px;
}

.title {
  font-size: 28px;

  font-weight: 700;

  margin-bottom: 20px;
}

.regions {
  display: flex;

  gap: 20px;
}

.region-card {
  width: 220px;

  padding: 20px;

  border-radius: 12px;

  background: #f5f5f5;

  &.opened {
    background: #e8f8ec;
  }

  .name {
    font-size: 18px;

    font-weight: 600;
  }

  .status {
    margin-top: 10px;

    color: #666;
  }
}
</style>
