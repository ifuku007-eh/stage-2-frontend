import type { Todo, CreateTodoInput, UpdateTodoInput, ApiResponse } from '../types'

const BASE_URL = 'http://localhost:3001/api'

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Network error' }))
    throw new Error(err.error || `HTTP ${res.status}`)
  }
  return res.json()
}

export const api = {
  async getTodos(): Promise<Todo[]> {
    const res = await fetch(`${BASE_URL}/todos`)
    const json = await handleResponse<ApiResponse<Todo[]>>(res)
    return json.data
  },
  async createTodo(input: CreateTodoInput): Promise<Todo> {
    const res = await fetch(`${BASE_URL}/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    })
    const json = await handleResponse<ApiResponse<Todo>>(res)
    return json.data
  },
  async updateTodo(id: string, input: UpdateTodoInput): Promise<Todo> {
    const res = await fetch(`${BASE_URL}/todos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    })
    const json = await handleResponse<ApiResponse<Todo>>(res)
    return json.data
  },
  async deleteTodo(id: string): Promise<void> {
    const res = await fetch(`${BASE_URL}/todos/${id}`, { method: 'DELETE' })
    await handleResponse<{ message: string }>(res)
  },
}
