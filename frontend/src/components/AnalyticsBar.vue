<script setup lang="ts">
import {
  Trophy,
  Headphones,
  ChartNoAxesColumn,
  Play
} from 'lucide-vue-next'

import { useSoundStore } from '../stores/soundStore'
import { useAudioStore } from '../stores/audioStore'

import { categoryNames } from '../types'

const soundStore = useSoundStore()
const audioStore = useAudioStore()

function playSoundOfTheDay() {
  const sound =
    soundStore.statistics.sound_of_the_day

  if (sound) {
    audioStore.play(sound)
  }
}
</script>

<template>
  <section class="grid grid-cols-1 md:grid-cols-3 gap-4">

    <div class="card bg-base-100 shadow">
      <div class="card-body">

        <div class="flex items-center gap-2">
          <Trophy class="text-warning" />

          <span class="badge badge-warning">
            Звук дня
          </span>
        </div>

        <template
          v-if="soundStore.statistics.sound_of_the_day"
        >
          <h2 class="card-title">
            {{
              soundStore.statistics
                .sound_of_the_day.title
            }}
          </h2>

          <p>
            {{
              soundStore.statistics
                .sound_of_the_day.daily_plays
            }}
            запусків за 24 години
          </p>

          <button
            class="btn btn-warning btn-sm"
            @click="playSoundOfTheDay"
          >
            <Play :size="16" />
            Відтворити
          </button>
        </template>

        <p v-else class="opacity-60">
          Поки немає відтворень
        </p>

      </div>
    </div>

    <div class="card bg-base-100 shadow">
      <div class="card-body">
        <Headphones class="text-primary" />

        <p>Усього відтворень</p>

        <h2 class="text-4xl font-bold">
          {{ soundStore.statistics.total_plays }}
        </h2>

        <p class="opacity-60">
          Звуків у бібліотеці:
          {{ soundStore.statistics.total_sounds }}
        </p>
      </div>
    </div>

    <div class="card bg-base-100 shadow">
      <div class="card-body">

        <ChartNoAxesColumn class="text-secondary" />

        <p>Популярна категорія</p>

        <template
          v-if="soundStore.statistics.popular_category"
        >
          <h2 class="card-title">
            {{
              categoryNames[
                soundStore.statistics
                  .popular_category.category
              ]
            }}
          </h2>

          <p>
            {{
              soundStore.statistics
                .popular_category.play_count
            }}
            запусків
          </p>
        </template>

        <p v-else class="opacity-60">
          Недостатньо даних
        </p>

      </div>
    </div>

  </section>
</template>