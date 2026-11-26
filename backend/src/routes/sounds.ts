import { Router } from 'express'
import { randomUUID } from 'node:crypto'

import {
  getSounds,
  saveSounds,
  getHistory,
  saveHistory
} from '../storage'

import {
  categories,
  colors,
  playSources
} from '../types'

import type {
  Sound,
  PlayHistory
} from '../types'

const router = Router()

function isValidAudioUrl(value: unknown): boolean {
  if (typeof value !== 'string') {
    return false
  }

  if (value.startsWith('/audio/')) {
    return /^\/audio\/[\w.-]+\.(mp3|wav|ogg)$/i.test(value)
  }

  try {
    const url = new URL(value)

    return (
      (url.protocol === 'https:' ||
       url.protocol === 'http:') &&
      /\.(mp3|wav|ogg)$/i.test(url.pathname)
    )
  } catch {
    return false
  }
}

function isValidHotkey(value: unknown): boolean {
  if (value === null) {
    return true
  }

  if (typeof value !== 'string') {
    return false
  }

  return /^(Key[A-Z]|Digit[0-9]|Space)$/.test(value)
}

function validateSound(sound: Sound): string | null {
  if (
    typeof sound.title !== 'string' ||
    !sound.title.trim()
  ) {
    return 'Введіть назву звуку'
  }

  if (!categories.includes(sound.category)) {
    return 'Некоректна категорія'
  }

  if (!colors.includes(sound.color)) {
    return 'Некоректний колір'
  }

  if (!isValidAudioUrl(sound.audio_url)) {
    return 'Некоректне посилання на аудіофайл'
  }

  if (!isValidHotkey(sound.hotkey)) {
    return 'Некоректна гаряча клавіша'
  }

  if (typeof sound.is_favorite !== 'boolean') {
    return 'Некоректний статус обраного'
  }

  return null
}

// GET /api/sounds
router.get('/', (req, res) => {
  let sounds = getSounds()

  const category = req.query.category
  const search = req.query.search

  if (typeof category === 'string' && category !== 'all') {
    sounds = sounds.filter(
      sound => sound.category === category
    )
  }

  if (typeof search === 'string') {
    sounds = sounds.filter(sound =>
      sound.title.toLowerCase().includes(
        search.toLowerCase()
      )
    )
  }

  res.json(sounds)
})

// POST /api/sounds/random
router.post('/random', (req, res) => {
  const sounds = getSounds()

  if (sounds.length === 0) {
    res.status(404).json({
      message: 'Бібліотека звуків порожня'
    })

    return
  }

  const index = Math.floor(
    Math.random() * sounds.length
  )

  res.json(sounds[index])
})

// GET /api/sounds/:id
router.get('/:id', (req, res) => {
  const sounds = getSounds()

  const sound = sounds.find(
    item => item.id === req.params.id
  )

  if (!sound) {
    res.status(404).json({
      message: 'Звук не знайдено'
    })

    return
  }

  res.json(sound)
})

// POST /api/sounds
router.post('/', (req, res) => {
  const sounds = getSounds()

  const sound: Sound = {
    id: randomUUID(),
    title: req.body.title,
    category: req.body.category,
    audio_url: req.body.audio_url,
    hotkey: req.body.hotkey ?? null,
    color: req.body.color ?? 'primary',
    play_count: 0,
    is_favorite: false,
    created_at: new Date().toISOString()
  }

  const error = validateSound(sound)

  if (error) {
    res.status(400).json({
      message: error
    })

    return
  }

  const hotkeyExists = sounds.some(
    item =>
      sound.hotkey !== null &&
      item.hotkey === sound.hotkey
  )

  if (hotkeyExists) {
    res.status(409).json({
      message: 'Ця гаряча клавіша вже використовується'
    })

    return
  }

  sound.title = sound.title.trim()

  sounds.push(sound)

  saveSounds(sounds)

  res.status(201).json(sound)
})

// PATCH /api/sounds/:id
router.patch('/:id', (req, res) => {
  const sounds = getSounds()

  const index = sounds.findIndex(
    item => item.id === req.params.id
  )

  if (index === -1) {
    res.status(404).json({
      message: 'Звук не знайдено'
    })

    return
  }

  const current = sounds[index]

  const updated: Sound = {
    ...current,

    title: req.body.title !== undefined
      ? req.body.title
      : current.title,

    category: req.body.category !== undefined
      ? req.body.category
      : current.category,

    audio_url: req.body.audio_url !== undefined
      ? req.body.audio_url
      : current.audio_url,

    hotkey: req.body.hotkey !== undefined
      ? req.body.hotkey
      : current.hotkey,

    color: req.body.color !== undefined
      ? req.body.color
      : current.color,

    is_favorite: req.body.is_favorite !== undefined
      ? req.body.is_favorite
      : current.is_favorite
  }

  const error = validateSound(updated)

  if (error) {
    res.status(400).json({
      message: error
    })

    return
  }

  const hotkeyExists = sounds.some(
    item =>
      item.id !== updated.id &&
      updated.hotkey !== null &&
      item.hotkey === updated.hotkey
  )

  if (hotkeyExists) {
    res.status(409).json({
      message: 'Ця гаряча клавіша вже використовується'
    })

    return
  }

  updated.title = updated.title.trim()

  sounds[index] = updated

  saveSounds(sounds)

  res.json(updated)
})

// DELETE /api/sounds/:id
router.delete('/:id', (req, res) => {
  const sounds = getSounds()

  const sound = sounds.find(
    item => item.id === req.params.id
  )

  if (!sound) {
    res.status(404).json({
      message: 'Звук не знайдено'
    })

    return
  }

  const updatedSounds = sounds.filter(
    item => item.id !== sound.id
  )

  const updatedHistory = getHistory().filter(
    item => item.sound_id !== sound.id
  )

  saveSounds(updatedSounds)
  saveHistory(updatedHistory)

  res.json({
    message: 'Звук успішно видалено'
  })
})

// POST /api/sounds/:id/play
router.post('/:id/play', (req, res) => {
  const sounds = getSounds()

  const sound = sounds.find(
    item => item.id === req.params.id
  )

  if (!sound) {
    res.status(404).json({
      message: 'Звук не знайдено'
    })

    return
  }

  const source = req.body.source

  if (!playSources.includes(source)) {
    res.status(400).json({
      message: 'Некоректне джерело відтворення'
    })

    return
  }

  sound.play_count++

  const event: PlayHistory = {
    id: randomUUID(),
    sound_id: sound.id,
    timestamp: new Date().toISOString(),
    source
  }

  const history = getHistory()

  history.push(event)

  saveSounds(sounds)
  saveHistory(history)

  res.json(sound)
})

export default router