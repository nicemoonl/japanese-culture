<template>
  <n-space vertical :size="24" class="max-w-4xl mx-auto">
    <!-- Header -->
    <div class="text-center">
      <n-h1 class="mb-4">About Japanese Culture</n-h1>
      <n-text class="text-xl">
        Understanding the depth and beauty of Japan's cultural heritage
      </n-text>
    </div>

    <!-- Mission Section -->
    <n-card title="Our Mission" size="large" v-if="false">
      <n-text class="leading-relaxed mb-6 block">
        This project aims to showcase and preserve the rich cultural traditions of Japan. 
        From ancient ceremonies to modern adaptations, we explore how Japanese culture 
        continues to influence and inspire the world.
      </n-text>
      
      <n-grid :cols="2" :x-gap="24" responsive="screen">
        <n-grid-item>
          <n-h3 class="mb-3">Traditional Values</n-h3>
          <n-space vertical :size="8">
            <n-text v-for="value in traditionalValues" :key="value" class="flex items-center">
              <n-icon color="#18a058" class="mr-2">
                <div class="w-2 h-2 bg-current rounded-full"></div>
              </n-icon>
              {{ value }}
            </n-text>
          </n-space>
        </n-grid-item>
        
        <n-grid-item>
          <n-h3 class="mb-3">Cultural Elements</n-h3>
          <n-space vertical :size="8">
            <n-text v-for="element in culturalElements" :key="element" class="flex items-center">
              <n-icon color="#18a058" class="mr-2">
                <div class="w-2 h-2 bg-current rounded-full"></div>
              </n-icon>
              {{ element }}
            </n-text>
          </n-space>
        </n-grid-item>
      </n-grid>
    </n-card>

    <!-- Technology Stack -->
    <n-card title="Technology Stack" size="large">
      <n-text class="mb-6 block">
        This application is built with modern web technologies to provide a smooth and 
        responsive experience while exploring Japanese culture.
      </n-text>
      
      <n-grid :cols="4" :x-gap="16" :y-gap="16" responsive="screen">
        <n-grid-item v-for="tech in technologies" :key="tech.name">
          <n-card size="small" class="text-center">
            <div class="text-2xl mb-2">{{ tech.icon }}</div>
            <n-text strong>{{ tech.name }}</n-text>
            <n-text depth="3" class="text-sm block">{{ tech.version }}</n-text>
          </n-card>
        </n-grid-item>
      </n-grid>
    </n-card>
  </n-space>
</template>

<script setup lang="ts">
interface Technology {
  name: string
  version: string
  icon: string
}

const traditionalValues = [
  'Respect and Harmony (Wa)',
  'Mindfulness and Presence',
  'Craftsmanship and Perfection',
  'Nature Appreciation'
]

const culturalElements = [
  'Traditional Arts and Crafts',
  'Seasonal Celebrations',
  'Spiritual Practices',
  'Culinary Traditions'
]

const technologies: Technology[] = [
  { name: 'Vue.js', version: '3.4+', icon: '💚' },
  { name: 'TypeScript', version: '5.3+', icon: '🔷' },
  { name: 'TailwindCSS', version: '3.3+', icon: '🎨' },
  { name: 'Naive UI', version: '2.35+', icon: '🎭' },
  { name: 'Vite', version: '5.0+', icon: '⚡' }
]
</script>
