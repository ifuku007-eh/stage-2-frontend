export interface Todo {
  id: string
  title: string
  description: string
  completed: boolean
  createdAt: string
  updatedAt: string
  _optimistic?: boolean
  _deleting?: boolean
}

export interface CreateTodoInput {
  title: string
  description: string
}

export interface UpdateTodoInput {
  title?: string
  description?: string
  completed?: boolean
}

export interface ApiResponse<T> {
  data: T
  message?: string
  total?: number
}

export type LoadingState = {
  fetch: boolean
  create: boolean
  update: Set<string>
  delete: Set<string>
}

export interface TodoContextType {
  todos: Todo[]
  loading: LoadingState
  error: string | null
  fetchTodos: () => Promise<void>
  createTodo: (input: CreateTodoInput) => Promise<void>
  updateTodo: (id: string, input: UpdateTodoInput) => Promise<void>
  deleteTodo: (id: string) => Promise<void>
  toggleComplete: (id: string) => Promise<void>
  clearError: () => void
}
