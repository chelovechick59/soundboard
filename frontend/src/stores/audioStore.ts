import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

import { useSoundStore } from './soundStore'
import { useToastStore } from './toastStore'

import type {
  Sound,
  PlaySource
} from '../types'

export const useAudioStore = defineStore('audio', () => {
  const soundStore = useSoundStore()
  const toast = useToastStore()

  const volume = ref(0.5)
  const muted = ref(false)

  const activeId = ref<string | null>(null)

  let audio: HTMLAudioElement | null = null

  function updateVolume() {
    if (audio) {
      audio.volume = volume.value
      audio.muted = muted.value
    }
  }

  watch([volume, muted], updateVolume)

  function toggleMute() {
    muted.value = !muted.value
  }

  function stop() {
    if (audio) {
      audio.pause()
      audio = null
    }

    activeId.value = null
  }

  async function play(
    sound: Sound,
    source: PlaySource = 'click'
  ) {
    stop()

    const player = new Audio(sound.audio_url)

    audio = player

    player.volume = volume.value
    player.muted = muted.value

    let started = false

    player.onended = () => {
      if (audio === player) {
        audio = null
        activeId.value = null
      }
    }

    player.onerror = () => {
      if (audio === player && started) {
        stop()

        toast.add(
          'Помилка завантаження аудіофайлу',
          'error'
        )
      }
    }

    try {
      await player.play()

      if (audio !== player) return

      started = true
      activeId.value = sound.id

      void soundStore.registerPlay(
        sound.id,
        source
      )
    } catch {
      if (audio !== player) return

      stop()

      toast.add(
        'Не вдалося відтворити звук',
        'error'
      )
    }
  }

  async function playRandom() {
    const sound = await soundStore.getRandomSound()

    if (sound) {
      await play(sound, 'random_mix')
    }
  }

  return {
    volume,
    muted,
    activeId,
    toggleMute,
    stop,
    play,
    playRandom
  }
})