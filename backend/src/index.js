import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { evaluateAnswer } from './routes/evaluate.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}))
app.use(express.json({ limit: '10kb' }))

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok', service: 'labmentix-api' }))

// Routes
app.post('/api/evaluate', evaluateAnswer)

// 404
app.use((req, res) => res.status(404).json({ error: 'Not found' }))

// Error handler
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})

app.listen(PORT, () => console.log(`Labmentix API running on port ${PORT}`))
