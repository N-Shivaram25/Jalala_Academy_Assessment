import axios from 'axios'

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('magnus-token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

const unwrap = (response) => response.data.data ?? response.data

export const employeeApi = {
  list: async () => {
    const data = await client.get('/employees')
    const result = unwrap(data)
    return Array.isArray(result) ? result : result.employees || []
  },
  get: async (id) => unwrap(await client.get(`/employees/${id}`)),
  create: async (employee) => unwrap(await client.post('/employees', employee)),
  update: async (id, employee) => unwrap(await client.put(`/employees/${id}`, employee)),
  remove: async (id) => unwrap(await client.delete(`/employees/${id}`)),
}

export const authApi = {
  register: async (credentials) => unwrap(await client.post('/auth/register', credentials)),
  login: async (credentials) => unwrap(await client.post('/auth/login', credentials)),
  profile: async () => unwrap(await client.get('/auth/profile')),
}

export default client