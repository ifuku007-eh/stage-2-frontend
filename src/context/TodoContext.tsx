import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react';
import type {
  Todo,
  TodoContextType,
  LoadingState,
  CreateTodoInput,
  UpdateTodoInput,
} from '../types';
import { api } from '../hooks/useApi';

// ==============================
// State & Actions
// ==============================

interface State {
  todos: Todo[];
  loading: LoadingState;
  error: string | null;
}

type Action =
  | { type: 'SET_TODOS'; payload: Todo[] }
  | { type: 'ADD_TODO_OPTIMISTIC'; payload: Todo }
  | { type: 'CONFIRM_TODO_CREATION'; payload: { tempId: string; todo: Todo } }
  | { type: 'ROLLBACK_TODO_CREATION'; payload: { tempId: string } }
  | { type: 'UPDATE_TODO_OPTIMISTIC'; payload: { id: string; changes: Partial<Todo> } }
  | { type: 'CONFIRM_TODO_UPDATE'; payload: { id: string; todo: Todo } }
  | { type: 'ROLLBACK_TODO_UPDATE'; payload: { id: string; original: Todo } }
  | { type: 'DELETE_TODO_OPTIMISTIC'; payload: { id: string } }
  | { type: 'CONFIRM_TODO_DELETE'; payload: { id: string } }
  | { type: 'ROLLBACK_TODO_DELETE'; payload: { id: string } }
  | { type: 'SET_LOADING_FETCH'; payload: boolean }
  | { type: 'SET_LOADING_CREATE'; payload: boolean }
  | { type: 'SET_LOADING_UPDATE'; payload: { id: string; loading: boolean } }
  | { type: 'SET_LOADING_DELETE'; payload: { id: string; loading: boolean } }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'CLEAR_ERROR' };

const initialState: State = {
  todos: [],
  loading: {
    fetch: false,
    create: false,
    update: new Set(),
    delete: new Set(),
  },
  error: null,
};

function todoReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_TODOS':
      return { ...state, todos: action.payload };

    case 'ADD_TODO_OPTIMISTIC':
      return { ...state, todos: [action.payload, ...state.todos] };

    case 'CONFIRM_TODO_CREATION':
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.payload.tempId ? action.payload.todo : t
        ),
      };

    case 'ROLLBACK_TODO_CREATION':
      return {
        ...state,
        todos: state.todos.filter(t => t.id !== action.payload.tempId),
      };

    case 'UPDATE_TODO_OPTIMISTIC':
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.payload.id
            ? { ...t, ...action.payload.changes, _optimistic: true }
            : t
        ),
      };

    case 'CONFIRM_TODO_UPDATE':
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.payload.id ? { ...action.payload.todo, _optimistic: false } : t
        ),
      };

    case 'ROLLBACK_TODO_UPDATE':
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.payload.id ? action.payload.original : t
        ),
      };

    case 'DELETE_TODO_OPTIMISTIC':
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.payload.id ? { ...t, _deleting: true } : t
        ),
      };

    case 'CONFIRM_TODO_DELETE':
      return {
        ...state,
        todos: state.todos.filter(t => t.id !== action.payload.id),
      };

    case 'ROLLBACK_TODO_DELETE':
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.payload.id ? { ...t, _deleting: false } : t
        ),
      };

    case 'SET_LOADING_FETCH':
      return { ...state, loading: { ...state.loading, fetch: action.payload } };

    case 'SET_LOADING_CREATE':
      return { ...state, loading: { ...state.loading, create: action.payload } };

    case 'SET_LOADING_UPDATE': {
      const updateSet = new Set(state.loading.update);
      action.payload.loading ? updateSet.add(action.payload.id) : updateSet.delete(action.payload.id);
      return { ...state, loading: { ...state.loading, update: updateSet } };
    }

    case 'SET_LOADING_DELETE': {
      const deleteSet = new Set(state.loading.delete);
      action.payload.loading ? deleteSet.add(action.payload.id) : deleteSet.delete(action.payload.id);
      return { ...state, loading: { ...state.loading, delete: deleteSet } };
    }

    case 'SET_ERROR':
      return { ...state, error: action.payload };

    case 'CLEAR_ERROR':
      return { ...state, error: null };

    default:
      return state;
  }
}

// ==============================
// Context
// ==============================

const TodoContext = createContext<TodoContextType | null>(null);

// ==============================
// Provider
// ==============================

export function TodoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  const fetchTodos = useCallback(async () => {
    dispatch({ type: 'SET_LOADING_FETCH', payload: true });
    dispatch({ type: 'CLEAR_ERROR' });
    try {
      const todos = await api.getTodos();
      dispatch({ type: 'SET_TODOS', payload: todos });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: (err as Error).message });
    } finally {
      dispatch({ type: 'SET_LOADING_FETCH', payload: false });
    }
  }, []);

  // Optimistic Create
  const createTodo = useCallback(async (input: CreateTodoInput) => {
    const tempId = `temp-${Date.now()}`;
    const optimisticTodo: Todo = {
      id: tempId,
      title: input.title,
      description: input.description,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      _optimistic: true,
    };

    // Optimistic update - tampilkan langsung
    dispatch({ type: 'ADD_TODO_OPTIMISTIC', payload: optimisticTodo });
    dispatch({ type: 'SET_LOADING_CREATE', payload: true });

    try {
      const created = await api.createTodo(input);
      dispatch({ type: 'CONFIRM_TODO_CREATION', payload: { tempId, todo: created } });
    } catch (err) {
      // Rollback jika gagal
      dispatch({ type: 'ROLLBACK_TODO_CREATION', payload: { tempId } });
      dispatch({ type: 'SET_ERROR', payload: (err as Error).message });
    } finally {
      dispatch({ type: 'SET_LOADING_CREATE', payload: false });
    }
  }, []);

  // Optimistic Update
  const updateTodo = useCallback(async (id: string, input: UpdateTodoInput) => {
    const original = state.todos.find(t => t.id === id);
    if (!original) return;

    // Optimistic update - tampilkan langsung
    dispatch({ type: 'UPDATE_TODO_OPTIMISTIC', payload: { id, changes: input } });
    dispatch({ type: 'SET_LOADING_UPDATE', payload: { id, loading: true } });

    try {
      const updated = await api.updateTodo(id, input);
      dispatch({ type: 'CONFIRM_TODO_UPDATE', payload: { id, todo: updated } });
    } catch (err) {
      // Rollback jika gagal
      dispatch({ type: 'ROLLBACK_TODO_UPDATE', payload: { id, original } });
      dispatch({ type: 'SET_ERROR', payload: (err as Error).message });
    } finally {
      dispatch({ type: 'SET_LOADING_UPDATE', payload: { id, loading: false } });
    }
  }, [state.todos]);

  // Optimistic Delete
  const deleteTodo = useCallback(async (id: string) => {
    // Optimistic - mark as deleting
    dispatch({ type: 'DELETE_TODO_OPTIMISTIC', payload: { id } });
    dispatch({ type: 'SET_LOADING_DELETE', payload: { id, loading: true } });

    try {
      await api.deleteTodo(id);
      dispatch({ type: 'CONFIRM_TODO_DELETE', payload: { id } });
    } catch (err) {
      // Rollback jika gagal
      dispatch({ type: 'ROLLBACK_TODO_DELETE', payload: { id } });
      dispatch({ type: 'SET_ERROR', payload: (err as Error).message });
    } finally {
      dispatch({ type: 'SET_LOADING_DELETE', payload: { id, loading: false } });
    }
  }, []);

  const toggleComplete = useCallback(async (id: string) => {
    const todo = state.todos.find(t => t.id === id);
    if (!todo) return;
    await updateTodo(id, { completed: !todo.completed });
  }, [state.todos, updateTodo]);

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return (
    <TodoContext.Provider
      value={{
        todos: state.todos,
        loading: state.loading,
        error: state.error,
        fetchTodos,
        createTodo,
        updateTodo,
        deleteTodo,
        toggleComplete,
        clearError,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

// ==============================
// Custom Hook - useContext
// ==============================

export function useTodo(): TodoContextType {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('useTodo must be used inside TodoProvider');
  return ctx;
}
