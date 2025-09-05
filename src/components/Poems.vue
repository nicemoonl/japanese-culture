<template>
  <n-space vertical :size="24">
    <!-- Header -->
    <div class="text-center">
      <n-h1 class="mb-4 text-matcha-600">百人一首</n-h1>
    </div>

    <!-- Gallery View -->
    <n-card v-if="selectedView === 'Gallery'" :bordered="false">
      <n-grid :cols="gridCols" :x-gap="16" :y-gap="16" responsive="screen">
        <n-grid-item v-for="poem in filteredPoems" :key="poem.id">
          <n-card 
            hoverable 
            :bordered="false"
            class="cursor-pointer text-center poem-card" 
            @click="selectPoem(poem)"
          >
            <div class="relative">
              <n-image
                :src="poem.imageUrl"
                :alt="`Poem ${poem.id} by ${poem.poet}`"
                class="h-48 object-cover rounded"
                :fallback-src="'/placeholder-poem.svg'"
                :preview-disabled="true"
                @error="handleImageError(poem)"
              />
            </div>
            <div class="mt-3">
              <n-text strong class="block">{{ poem.id }} {{ poem.poet }}</n-text>
            </div>
            <div class="mt-1">
              <n-text strong class="block">{{ poem.japanese.split(' ')[0] }}</n-text>
            </div>
          </n-card>
        </n-grid-item>
      </n-grid>
    </n-card>

    <!-- Detailed Poem Modal -->
    <n-modal v-model:show="showPoemModal" preset="card" class="w-96 max-w-90vw">
      <template #header>
        <n-space align="center">
          <span class="text-lg">{{ selectedPoem?.id }}</span>
          <n-h3 class="mb-0">{{ selectedPoem?.poet }}</n-h3>
        </n-space>
      </template>
      
      <div v-if="selectedPoem">
        <n-image
          :src="selectedPoem.imageUrl"
          :alt="`Poem ${selectedPoem.id}`"
          class="w-full mb-4 rounded"
          :preview-disabled="true"
        />
        
        <n-space vertical :size="12">
          <div>
            <n-text class="mt-2 japanese-text text-base whitespace-pre-line">
              {{ selectedPoem.japanese.split(' ')[0] }} {{ selectedPoem.japanese.split(' ')[1] }}
              <br/>
              {{ selectedPoem.japanese.split(' ')[2] }} {{ selectedPoem.japanese.split(' ')[3] }} {{ selectedPoem.japanese.split(' ')[4] }}
            </n-text>
          </div>
          <div>
            <n-text class="mt-3 japanese-text italic text-sm whitespace-pre-line">
              {{ selectedPoem.hiragana.split(' ')[0] }} {{ selectedPoem.hiragana.split(' ')[1] }}
              <br/>
              {{ selectedPoem.hiragana.split(' ')[2] }} {{ selectedPoem.hiragana.split(' ')[3] }} {{ selectedPoem.hiragana.split(' ')[4] }}
              </n-text>
          </div>
        </n-space>
      </div>
    </n-modal>
  </n-space>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { hyakuninIsshuCards } from '../data/hyakuninIsshu'

interface Poem {
  id: number
  poet: string
  japanese: string
  imageUrl: string
}

const searchQuery = ref('')
const selectedView = ref('Gallery')
const showPoemModal = ref(false)
const selectedPoem = ref<Poem | null>(null)
const poems = ref<Poem[]>([])

const gridCols = computed(() => {
  return selectedView.value === 'Gallery' ? '2 s:3 m:4 l:5 xl:6' : '1'
})

const filteredPoems = computed(() => {
  if (!searchQuery.value.trim()) {
    return poems.value
  }
  
  const query = searchQuery.value.toLowerCase()
  return poems.value.filter(poem => 
    poem.id.toString().includes(query) ||
    poem.poet.toLowerCase().includes(query) ||
    poem.japanese.toLowerCase().includes(query)
  )
})

const selectPoem = (poem: Poem) => {
  selectedPoem.value = poem
  showPoemModal.value = true
}

const handleImageError = (poem: Poem) => {
  console.warn(`Image failed to load for poem ${poem.id}:`, poem.imageUrl)
}

// Convert HyakuninIsshuCard data to Poem format
const convertToPoems = (): Poem[] => {
  return hyakuninIsshuCards.map(card => ({
    id: card.poemNumber,
    poet: card.authorNameJapanese || `詠み人${card.poemNumber}`,
    japanese: card.poemJapaneseKanji || card.poemJapanese || `歌${card.poemNumber}`,
    hiragana: card.poemJapanese || '',
    imageUrl: card.cardImage,
  }))
}

onMounted(() => {
  poems.value = convertToPoems()
})
</script>

<style scoped>
.poem-card:hover {
  transform: translateY(-2px);
  transition: transform 0.2s ease;
}

.n-blockquote {
  border-left: 4px solid #18a058;
  padding-left: 16px;
  margin: 8px 0;
  font-style: italic;
}

.japanese-text {
  font-family: "Sawarabi Mincho", "Yu Gothic", "Hiragino Kaku Gothic Pro", "Meiryo", sans-serif;
  line-height: 1.2;
  letter-spacing: 0.1em;
}
</style>
