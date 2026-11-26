import express from 'express'
import cors from 'cors'
import path from 'node:path'

import type {
  Request,
  Response,
  NextFunction
} from 'express'

import soundsRouter from './routes/sounds'
import statsRouter from './routes/stats'

const app = express()

const PORT = 3000

app.use(cors())

app.use(express.json({
  limit: '100kb'
}))

app.use(
  '/audio',
  express.static(
    path.join(process.cwd(), 'public', 'audio')
  )
)

app.use('/api/sounds', soundsRouter)

app.use('/api/stats', statsRouter)

app.get('/', (req, res) => {
  res.json({
    message: 'Meme Soundboard API працює'
  })
})

app.use((req, res) => {
  res.status(404).json({
    message: 'Ендпоінт не знайдено'
  })
})

app.use((
  error: Error & { status?: number },
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (res.headersSent) {
    next(error)
    return
  }

  console.error(error)

  res.status(error.status === 400 ? 400 : 500).json({
    message: error.status === 400
      ? 'Некоректний JSON'
      : 'Внутрішня помилка сервера'
  })
})

app.listen(PORT, '127.0.0.1', () => {
  console.log(
    `Server started: http://localhost:${PORT}`
  )
})