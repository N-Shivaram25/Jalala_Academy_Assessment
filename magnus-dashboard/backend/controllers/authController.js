import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

function createToken(user) {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is required')
  return jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '12h' })
}

function authResponse(user) {
  return { token: createToken(user), user: { id: user.id, name: user.name, email: user.email, role: user.role } }
}

export async function register(req, res) {
  const password = await bcrypt.hash(req.body.password, 12)
  const user = await User.create({ ...req.body, password })
  res.status(201).json({ data: authResponse(user) })
}

export async function login(req, res) {
  const user = await User.findOne({ email: req.body.email }).select('+password')
  if (!user || !await bcrypt.compare(req.body.password, user.password)) return res.status(401).json({ message: 'Email or password is incorrect.' })
  res.json({ data: authResponse(user) })
}

export async function profile(req, res) {
  res.json({ data: { id: req.user.id, name: req.user.name, email: req.user.email, role: req.user.role } })
}