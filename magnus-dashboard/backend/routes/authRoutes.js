import { Router } from 'express'
import { login, profile, register } from '../controllers/authController.js'
import { requireAuth } from '../middleware/authMiddleware.js'
import { validate } from '../middleware/validate.js'
import { loginSchema, registerSchema } from '../validators/authValidation.js'

const router = Router()
router.post('/register', validate(registerSchema), register)
router.post('/login', validate(loginSchema), login)
router.get('/profile', requireAuth, profile)

export default router