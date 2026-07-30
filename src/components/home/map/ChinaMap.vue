<script setup lang="ts">
import { computed } from 'vue'

import { useRouter } from 'vue-router'

import VChart from 'vue-echarts'

import { use } from 'echarts/core'

import { GeoComponent, TooltipComponent } from 'echarts/components'

import { CanvasRenderer } from 'echarts/renderers'

import { MapChart } from 'echarts/charts'

import { registerChinaMap } from './china'

import { regionList } from '@/mock/region'

import type { CallbackDataParams, ECElementEvent } from 'echarts/types/dist/shared'

/**
 * 注册ECharts中国地图
 */
use([GeoComponent, TooltipComponent, MapChart, CanvasRenderer])

registerChinaMap()

const router = useRouter()

/**
 * 地区数据转换为地图数据
 */
const mapData = computed(() => {
  return regionList.map((region) => ({
    name: region.name,

    value: region.opened ? 1 : 0,

    itemStyle: {
      areaColor: region.opened ? '#f56c6c' : '#eeeeee',
    },
  }))
})

/**
 * ECharts配置
 */
const option = computed(() => ({
  tooltip: {
    trigger: 'item',

    formatter(params: CallbackDataParams) {
      const region = regionList.find((item) => item.name === params.name)

      if (!region) {
        return params.name
      }
    },
  },

  series: [
    {
      name: '中国地图',
      type: 'map',
      map: 'china',
      roam: true,
      selectedMode: false,
      zoom: 1.2,
      // 默认标签显示
      label: {
        show: true, // 显示名称
        color: '#333', // 字体颜色（可根据背景调整）
        fontSize: 9, // 字体大小
      },
      itemStyle: {
        areaColor: '#eeeeee',
        borderColor: '#000033',
      },
      emphasis: {
        itemStyle: {
          areaColor: '#409eff',
        },
      },

      data: mapData.value,
    },
  ],
}))

/**
 * 点击省份
 */
const clickProvince = (params: ECElementEvent) => {
  const region = regionList.find((item) => item.name === params.name)

  if (!region?.name) {
    return
  }

  /**
   * 未开放地区禁止进入
   */
  if (!region.opened) {
    return
  }

  router.push(`/province/${region.code}`)
}
</script>

<template>
  <div class="china-map">
    <VChart class="chart" :option="option" autoresize @click="clickProvince" />
  </div>
</template>

<style scoped lang="scss">
.china-map {
  width: 100%;

  height: 500px;
}

.chart {
  width: 100%;
  height: 100%;
}
</style>
