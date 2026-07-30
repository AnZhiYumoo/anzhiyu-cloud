<script setup lang="ts">
import ChinaMap from '@/components/home/map/ChinaMap.vue'
import HomeHeader from '@/components/home/HomeHeader.vue'
import HotCity from '@/components/home/HotCity.vue'
import RegionList from '@/components/home/RegionList.vue'
</script>

<template>
  <div class="home">
    <HomeHeader />

    <ChinaMap />

    <RegionList />

    <HotCity />
  </div>
</template>

<style lang="scss" scoped></style>
