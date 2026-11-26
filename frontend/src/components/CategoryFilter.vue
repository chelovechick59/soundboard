<script setup lang="ts">
import { useSoundStore } from '../stores/soundStore'
import { categoryNames } from '../types'

import type { Category } from '../types'

const soundStore = useSoundStore()

const categories: {
  id: Category | 'all'
  name: string
}[] = [
  { id: 'all', name: 'Всі' },
  { id: 'memes', name: categoryNames.memes },
  { id: 'games', name: categoryNames.games },
  { id: 'reactions', name: categoryNames.reactions },
  { id: 'anime', name: categoryNames.anime },
  { id: 'cinema', name: categoryNames.cinema }
]
</script>

<template>
  <div class="tabs tabs-box flex-wrap">
    <button
      v-for="item in categories"
      :key="item.id"
      class="tab"
      :class="{
        'tab-active': soundStore.category === item.id
      }"
      @click="soundStore.category = item.id"
    >
      {{ item.name }}
    </button>
  </div>
</template>