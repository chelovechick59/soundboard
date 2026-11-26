<script setup lang="ts">
import { reactive, ref } from 'vue'

import {
  X,
  Save,
  Keyboard
} from 'lucide-vue-next'

import { useSoundStore } from '../stores/soundStore'

import type {
  Sound,
  SoundInput,
  SoundColor
} from '../types'

import { categoryNames } from '../types'

const props = defineProps<{
  sound: Sound | null
}>()

const emit = defineEmits<{
  close: []
}>()

const soundStore = useSoundStore()

const hotkeyError = ref('')

const form = reactive<SoundInput>({
  title: props.sound?.title ?? '',
  category: props.sound?.category ?? 'memes',
  audio_url: props.sound?.audio_url ?? '',
  hotkey: props.sound?.hotkey ?? null,
  color: props.sound?.color ?? 'primary'
})

const colors: SoundColor[] = [
  'primary',
  'secondary',
  'accent',
  'warning',
  'error',
  'info'
]

function captureHotkey(event: KeyboardEvent) {
  event.preventDefault()
  event.stopPropagation()

  if (event.repeat) return

  hotkeyError.value = ''

  if (event.code === 'Escape') {
    form.hotkey = null
    return
  }

  const valid =
    /^(Key[A-Z]|Digit[0-9]|Space)$/.test(event.code)

  if (valid) {
    form.hotkey = event.code
  } else {
    hotkeyError.value =
      'Оберіть літеру, цифру або пробіл'
  }
}

function clearHotkey() {
  form.hotkey = null
  hotkeyError.value = ''
}

async function submit() {
  const data: SoundInput = {
    ...form,
    title: form.title.trim(),
    audio_url: form.audio_url.trim()
  }

  let success: boolean

  if (props.sound) {
    success = await soundStore.updateSound(
      props.sound.id,
      data
    )
  } else {
    success = await soundStore.createSound(data)
  }

  if (success) {
    emit('close')
  }
}
</script>

<template>
  <div
    class="modal modal-open"
    role="dialog"
    aria-modal="true"
    aria-label="Налаштування звуку"
  >
    <div class="modal-box">

      <button
        class="btn btn-ghost btn-sm btn-circle
               absolute right-3 top-3"
        aria-label="Закрити"
        :disabled="soundStore.saving"
        @click="emit('close')"
      >
        <X :size="20" />
      </button>

      <h2 class="text-xl font-bold mb-5">
        {{
          sound
            ? 'Редагування звуку'
            : 'Додавання звуку'
        }}
      </h2>

      <form
        class="flex flex-col gap-4"
        @submit.prevent="submit"
      >
        <label class="flex flex-col gap-2">
          Назва звуку

          <input
            v-model="form.title"
            class="input w-full"
            required
            placeholder="Назва мем-звуку"
          />
        </label>

        <label class="flex flex-col gap-2">
          Посилання на аудіофайл

          <input
            v-model="form.audio_url"
            class="input w-full"
            required
            placeholder="/audio/test.wav"
          />
        </label>

        <label class="flex flex-col gap-2">
          Категорія

          <select
            v-model="form.category"
            class="select w-full"
          >
            <option
              v-for="(name, id) in categoryNames"
              :key="id"
              :value="id"
            >
              {{ name }}
            </option>
          </select>
        </label>

        <label class="flex flex-col gap-2">
          Колір кнопки

          <select
            v-model="form.color"
            class="select w-full"
          >
            <option
              v-for="color in colors"
              :key="color"
              :value="color"
            >
              {{ color }}
            </option>
          </select>
        </label>

        <div class="flex flex-col gap-2">
          <span>Гаряча клавіша</span>

          <div class="flex gap-2">

            <label class="input flex-1">
              <Keyboard :size="20" />

              <input
                :value="form.hotkey ?? ''"
                readonly
                placeholder="Натисніть клавішу"
                aria-label="Гаряча клавіша"
                @keydown="captureHotkey"
              />
            </label>

            <button
              type="button"
              class="btn btn-outline btn-square"
              aria-label="Очистити клавішу"
              @click="clearHotkey"
            >
              <X :size="18" />
            </button>

          </div>

          <p
            v-if="hotkeyError"
            class="text-error text-sm"
          >
            {{ hotkeyError }}
          </p>
        </div>

        <div class="modal-action">

          <button
            type="button"
            class="btn"
            :disabled="soundStore.saving"
            @click="emit('close')"
          >
            Скасувати
          </button>

          <button
            type="submit"
            class="btn btn-primary"
            :disabled="
              soundStore.saving ||
              !form.title.trim() ||
              !form.audio_url.trim()
            "
          >
            <Save :size="18" />

            {{ sound ? 'Зберегти' : 'Додати' }}
          </button>

        </div>
      </form>

    </div>

    <div class="modal-backdrop bg-black/40"></div>
  </div>
</template>