import fs from 'node:fs'
import path from 'node:path'
import type { Sound, PlayHistory } from './types'

const dataPath = path.join(process.cwd(), 'data')

const soundsPath = path.join(
  dataPath,
  'sounds.json'
)

const historyPath = path.join(
  dataPath,
  'play_history.json'
)

function readJson<T>(filePath: string): T {
  const data = fs.readFileSync(filePath, 'utf-8')

  return JSON.parse(data) as T
}

function writeJson<T>(filePath: string, data: T) {
  const temporaryPath = filePath + '.tmp'

  fs.writeFileSync(
    temporaryPath,
    JSON.stringify(data, null, 2),
    'utf-8'
  )

  fs.renameSync(temporaryPath, filePath)
}

export function getSounds(): Sound[] {
  return readJson<Sound[]>(soundsPath)
}

export function saveSounds(sounds: Sound[]) {
  writeJson(soundsPath, sounds)
}

export function getHistory(): PlayHistory[] {
  return readJson<PlayHistory[]>(historyPath)
}

export function saveHistory(history: PlayHistory[]) {
  writeJson(historyPath, history)
}