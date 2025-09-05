<template>
  <n-config-provider :theme="theme" :theme-overrides="themeOverrides">
    <n-layout class="min-h-screen">
      <!-- background -->
      <div class="w-full h-full absolute top-0 left-0 z-[-2] bg-soy-100"></div>
      <div class="w-full h-24 absolute top-0 left-0 z-[-1] bg-gradient-to-b from-matcha-200 to-transparent "></div>
      <div class="w-full h-32 absolute bottom-0 left-0 z-[-1] bg-gradient-to-t from-soy-200 to-transparent "></div>
      <!-- Navigation -->
      <n-layout-header class="h-16 flex items-center px-6">
        <div class="max-w-7xl mx-auto w-full flex justify-between items-center">
          <div class="flex items-center">
            <h1 v-if="false" class="text-xl font-bold">Japanese Culture</h1>
          </div>
          <n-space>
            <n-button 
              text 
              @click="() => $router.push('/')"
              :type="$route.path === '/' ? 'primary' : 'default'"
            >
              主頁
            </n-button>
            <n-button 
              text 
              @click="() => $router.push('/poems')"
              :type="$route.path === '/poems' ? 'primary' : 'default'"
            >
              百人一首
            </n-button>
            <n-button 
              text 
              @click="() => $router.push('/about')"
              :type="$route.path === '/about' ? 'primary' : 'default'"
            >
              關於
            </n-button>
            <n-button circle @click="toggleTheme" v-if="false">
              <template #icon>
                <n-icon>
                  <component :is="themeIcon" />
                </n-icon>
              </template>
            </n-button>
          </n-space>
        </div>
      </n-layout-header>

      <!-- Main content -->
      <n-layout-content class="p-6">
        <div class="max-w-7xl mx-auto">
          <router-view />
        </div>
      </n-layout-content>
    </n-layout>
  </n-config-provider>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { darkTheme } from 'naive-ui'
import { Moon, Sunny } from '@vicons/ionicons5'

const isDark = ref(false)

// Theme overrides for transparent backgrounds
const themeOverrides = {
  common: {
    bodyColor: 'transparent',
    cardColor: 'transparent',
    modalColor: 'linear-gradient(to bottom, #dcf2dd, 10%, #fcfcdc)',
    popoverColor: 'transparent',
    tableHeaderColor: 'transparent',
    tableColor: 'transparent',
    inputColor: 'transparent',
    buttonColor2: 'transparent',
    buttonColor2Hover: 'rgba(255, 255, 255, 0.1)',
    buttonColor2Pressed: 'rgba(255, 255, 255, 0.05)',
  }
}

const theme = computed(() => isDark.value ? darkTheme : null)
const themeIcon = computed(() => isDark.value ? Sunny : Moon)

const toggleTheme = () => {
  isDark.value = !isDark.value
}
</script>

<style scoped>
.router-link-active {
  @apply text-primary-600 font-semibold;
}
</style>
