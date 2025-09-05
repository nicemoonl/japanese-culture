<template>
  <n-space vertical :size="24">
    <!-- Hero Section -->
    <n-card v-if="false">
      <n-gradient-text type="primary" class="text-4xl font-bold">
        Welcome to Japanese Culture
      </n-gradient-text>
      <n-text class="text-xl mt-4 block">
        Discover the rich traditions, art, and philosophy of Japan
      </n-text>
    </n-card>

    <!-- Feature Cards -->
    <n-grid :cols="3" :x-gap="16" :y-gap="16" responsive="screen">
      <n-grid-item 
        v-for="feature in features"
        :key="feature.id"
        :span="1"
      >
        <n-card 
          hoverable 
          class="cursor-pointer h-full" 
          @click="selectFeature(feature)"
        >
          <div class="text-3xl mb-4">{{ feature.icon }}</div>
          <n-h3 class="mb-2">{{ feature.title }}</n-h3>
          <n-text depth="3">{{ feature.description }}</n-text>
        </n-card>
      </n-grid-item>
    </n-grid>

    <!-- Selected Feature Modal -->
    <n-modal v-model:show="showModal" preset="card" class="w-96">
      <template #header>
        <n-space align="center">
          <span class="text-2xl">{{ selectedFeature?.icon }}</span>
          <n-h2>{{ selectedFeature?.title }}</n-h2>
        </n-space>
      </template>
      <n-text>{{ selectedFeature?.details }}</n-text>
      <template #footer>
        <n-space justify="end">
          <n-button @click="showModal = false">Close</n-button>
        </n-space>
      </template>
    </n-modal>
  </n-space>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const $router = useRouter()

interface Feature {
  id: number
  title: string
  description: string
  icon: string
  details: string
}

const selectedFeature = ref<Feature | null>(null)
const showModal = ref(false)

const features: Feature[] = [
  {
    id: 1,
    title: '百人一首',
    description: '100 famous Japanese poems',
    icon: '🍵',
    details: '100 famous Japanese poems'
  },
]

const selectFeature = (feature: Feature) => {
  // If it's the poems feature, navigate to poems page
  if (feature.id === 1) {
    $router.push('/poems')
    return
  }
  
  selectedFeature.value = feature
  showModal.value = true
}
</script>
