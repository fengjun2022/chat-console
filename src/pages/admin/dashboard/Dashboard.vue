<script lang="ts" setup>
import {  NGrid, NGridItem, NIcon, NSpace, NH2, NProgress, NStatistic, NButton } from 'naive-ui'
import { BarChartOutline, PeopleOutline, TrendingUpOutline, CashOutline, EyeOutline, EyeOffOutline } from '@vicons/ionicons5'
import { useGlobalStore } from '@/stores/global-store'
import { storeToRefs } from 'pinia'
import ThemeContainer from '@/components/ThemeContainer.vue'

const globalStore = useGlobalStore()
const { isDarkMode } = storeToRefs(globalStore)

</script>

<template>
  <ThemeContainer variant="main" :padding="'p-6'" class="min-h-[calc(100vh-4rem)]" :border="false" :shadow="false" :rounded="false">

    <NGrid :cols="4" :x-gap="20" :y-gap="20" class="mb-8" responsive="screen" :collapsed-rows="2">
      <NGridItem>
        <ThemeContainer
          variant="card"
          :shadow="'lg'"
          :blur="true"
          container-class="hover:shadow-xl transition-all duration-300"
          :border-color="isDarkMode ? '#424242' : '#e5e7eb'"
        >
          <div class="flex items-center">
            <div class="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mr-4">
              <NIcon :component="PeopleOutline" size="24" class="text-white" />
            </div>
            <div>
              <div class="text-2xl font-bold" :class="isDarkMode ? 'text-white' : 'text-gray-900'">1,234</div>
              <div class="text-sm" :class="isDarkMode ? 'text-gray-400' : 'text-gray-600'">总用户</div>
            </div>
          </div>
        </ThemeContainer>
      </NGridItem>

      <NGridItem>
        <ThemeContainer>
          <div class="flex items-center">
            <div class="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mr-4">
              <NIcon :component="TrendingUpOutline" size="24" class="text-white" />
            </div>
            <div>
              <div class="text-2xl font-bold" :class="isDarkMode ? 'text-white' : 'text-gray-900'">856</div>
              <div class="text-sm" :class="isDarkMode ? 'text-gray-400' : 'text-gray-600'">活跃用户</div>
            </div>
          </div>
        </ThemeContainer>

      </NGridItem>

      <NGridItem>
        <ThemeContainer>
            <div class="flex items-center">
              <div class="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center mr-4">
                <NIcon :component="CashOutline" size="24" class="text-white" />
              </div>
              <div>
                <div class="text-2xl font-bold" :class="isDarkMode ? 'text-white' : 'text-gray-900'">$12,345</div>
                <div class="text-sm" :class="isDarkMode ? 'text-gray-400' : 'text-gray-600'">收入</div>
              </div>
            </div>

        </ThemeContainer>

      </NGridItem>

      <NGridItem>
        <ThemeContainer >
          <div class="flex items-center">
            <div class="w-12 h-12 bg-gradient-to-r from-violet-500 to-purple-500 rounded-xl flex items-center justify-center mr-4">
              <NIcon :component="BarChartOutline" size="24" class="text-white" />
            </div>
            <div>
              <div class="text-2xl font-bold" :class="isDarkMode ? 'text-white' : 'text-gray-900'">68%</div>
              <div class="text-sm" :class="isDarkMode ? 'text-gray-400' : 'text-gray-600'">转化率</div>
            </div>
          </div>
        </ThemeContainer>
      </NGridItem>
    </NGrid>

    <NGrid :cols="2" :x-gap="20" :y-gap="20" responsive="screen" :collapsed-rows="1">
      <NGridItem>
        <ThemeContainer >
          <template #header>
            <div class="flex items-center space-x-3">
              <div class="w-8 h-8 bg-gradient-to-r from-violet-500 to-blue-500 rounded-lg flex items-center justify-center">
                <NIcon :component="BarChartOutline" size="16" class="text-white" />
              </div>
              <span class="font-semibold" :class="isDarkMode ? 'text-white' : 'text-gray-900'">项目进度</span>
            </div>
          </template>
          <NSpace vertical size="large">
            <div>
              <div class="flex justify-between mb-3">
                <span class="font-medium" :class="isDarkMode ? 'text-gray-400' : 'text-gray-600'">项目 A</span>
                <span class="font-semibold text-violet-600">75%</span>
              </div>
              <NProgress :percentage="75" type="line" :color="'linear-gradient(90deg, #8b5cf6 0%, #3b82f6 100%)'" :rail-color="'#f1f5f9'" />
            </div>
            <div>
              <div class="flex justify-between mb-3">
                <span class="font-medium" :class="isDarkMode ? 'text-gray-400' : 'text-gray-600'">项目 B</span>
                <span class="font-semibold text-violet-600">45%</span>
              </div>
              <NProgress :percentage="45" type="line" :color="'linear-gradient(90deg, #8b5cf6 0%, #3b82f6 100%)'" :rail-color="'#f1f5f9'" />
            </div>
            <div>
              <div class="flex justify-between mb-3">
                <span class="font-medium" :class="isDarkMode ? 'text-gray-400' : 'text-gray-600'">项目 C</span>
                <span class="font-semibold text-violet-600">90%</span>
              </div>
              <NProgress :percentage="90" type="line" :color="'linear-gradient(90deg, #8b5cf6 0%, #3b82f6 100%)'" :rail-color="'#f1f5f9'" />
            </div>
          </NSpace>
        </ThemeContainer>
      </NGridItem>

      <NGridItem>
        <ThemeContainer >
          <template #header>
            <div class="flex items-center space-x-3">
              <div class="w-8 h-8 bg-gradient-to-r from-violet-500 to-blue-500 rounded-lg flex items-center justify-center">
                <NIcon :component="TrendingUpOutline" size="16" class="text-white" />
              </div>
              <span class="font-semibold" :class="isDarkMode ? 'text-white' : 'text-gray-900'">最新活动</span>
            </div>
          </template>
          <NSpace vertical size="medium">
            <div class="border-l-4 border-violet-500 pl-4 py-2">
              <div class="font-medium" :class="isDarkMode ? 'text-white' : 'text-gray-900'">用户注册增长</div>
              <div class="text-sm" :class="isDarkMode ? 'text-gray-400' : 'text-gray-600'">2 小时前</div>
            </div>
            <div class="border-l-4 border-blue-500 pl-4 py-2">
              <div class="font-medium" :class="isDarkMode ? 'text-white' : 'text-gray-900'">系统更新完成</div>
              <div class="text-sm" :class="isDarkMode ? 'text-gray-400' : 'text-gray-600'">5 小时前</div>
            </div>
            <div class="border-l-4 border-emerald-500 pl-4 py-2">
              <div class="font-medium" :class="isDarkMode ? 'text-white' : 'text-gray-900'">新功能发布</div>
              <div class="text-sm" :class="isDarkMode ? 'text-gray-400' : 'text-gray-600'">1 天前</div>
            </div>
            <div class="border-l-4 border-amber-500 pl-4 py-2">
              <div class="font-medium" :class="isDarkMode ? 'text-white' : 'text-gray-900'">性能优化</div>
              <div class="text-sm" :class="isDarkMode ? 'text-gray-400' : 'text-gray-600'">2 天前</div>
            </div>
          </NSpace>
        </ThemeContainer>
      </NGridItem>
    </NGrid>
  </ThemeContainer>
</template>
