import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000',
  headers: { 'Content-Type': 'application/json' },
})
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('webmind_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
export const signup = async (payload) => (await api.post('/api/auth/signup', payload)).data
export const login = async (payload) => (await api.post('/api/auth/login', payload)).data
export const getMe = async () => (await api.get('/api/auth/me')).data
export const runTask = async (prompt) => (await api.post('/api/tasks', { prompt })).data
export const getTasks = async () => (await api.get('/api/tasks')).data
export const visitPage = async (url) => (await api.post('/api/modules/webpilot/visit', { url })).data
export const runModule = async (moduleId, prompt) => (await api.post(`/api/modules/${moduleId}/run`, { prompt })).data
export const getIntegrationStatus = async () => (await api.get('/api/modules/status')).data
export const health = async () => (await api.get('/api/health')).data
export default api
