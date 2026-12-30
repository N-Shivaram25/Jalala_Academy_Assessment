import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import connectDatabase from './config/db.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'
import authRoutes from './routes/authRoutes.js'
import employeeRoutes from './routes/employeeRoutes.js'

if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET must be set in the environment')

const app = express()
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || 'http://localhost:5173' }))
app.use(express.json({ limit: '100kb' }))
app.get('/api/health', (req, res) => res.json({ status: 'ok' }))
app.use('/api/auth', authRoutes)
app.use('/api/employees', employeeRoutes)
app.use(notFound)
app.use(errorHandler)

const port = Number(process.env.PORT) || 5000
connectDatabase().then(() => app.listen(port, () => console.info(`Magnus API listening on port ${port}`))).catch((error) => {
  console.error('Unable to start Magnus API:', error.message)
  process.exitCode = 1
})