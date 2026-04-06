import { useState } from 'react';
import { useTodo } from '../context/TodoContext';
import { TodoItem } from './TodoItem';
import { TodoForm } from './TodoForm';
import type { Todo } from '../types';

type FilterType = 'all' | 'active' | 'completed';

export function TodoList() {
  const { todos, loading, error, clearError, fetchTodos } = useTodo();
  const [showForm, setShowForm] = useState(false);
  const [editTodo, setEditTodo] = useState<Todo | null>(null);
  const [filter, setFilter] = useState<FilterType>('all');

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
  };

  function handleEdit(todo: Todo) {
    setEditTodo(todo);
    setShowForm(true);
  }

  function handleClose() {
    setShowForm(false);
    setEditTodo(null);
  }

  return (
    <div className="todo-list-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-top">
          <div>
            <h1 className="app-title">
              <span className="title-icon">✅</span>
              Todo App
            </h1>
            <p className="app-subtitle">Global State · CRUD · Optimistic Updates</p>
          </div>
          <button className="btn btn-primary btn-add" onClick={() => setShowForm(true)}>
            + Tambah Todo
          </button>
        </div>

        {/* Stats */}
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-card stat-active">
            <span className="stat-number">{stats.active}</span>
            <span className="stat-label">Aktif</span>
          </div>
          <div className="stat-card stat-done">
            <span className="stat-number">{stats.completed}</span>
            <span className="stat-label">Selesai</span>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="filter-tabs">
          {(['all', 'active', 'completed'] as FilterType[]).map(f => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'Semua' : f === 'active' ? 'Aktif' : 'Selesai'}
            </button>
          ))}
          <button
            className="filter-tab refresh-tab"
            onClick={fetchTodos}
            disabled={loading.fetch}
            title="Refresh"
          >
            {loading.fetch ? <span className="spinner spinner-sm" /> : '🔄'}
          </button>
        </div>
      </header>

      {/* Error Banner */}
      {error && (
        <div className="error-banner" role="alert">
          <span>⚠️ {error}</span>
          <button onClick={clearError} aria-label="Tutup error">✕</button>
        </div>
      )}

      {/* Loading state */}
      {loading.fetch && todos.length === 0 ? (
        <div className="loading-state">
          <div className="loading-spinner" />
          <p>Memuat todo...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            {filter === 'completed' ? '🎉' : filter === 'active' ? '☕' : '📋'}
          </div>
          <h3>
            {filter === 'completed'
              ? 'Belum ada yang selesai'
              : filter === 'active'
              ? 'Semua tugas selesai!'
              : 'Belum ada todo'}
          </h3>
          <p>
            {filter === 'all'
              ? 'Klik "+ Tambah Todo" untuk memulai'
              : filter === 'active'
              ? 'Selamat! Semua sudah dikerjakan 🎊'
              : 'Selesaikan beberapa todo dulu'}
          </p>
        </div>
      ) : (
        <ul className="todo-list" aria-label="Daftar todo">
          {filtered.map(todo => (
            <li key={todo.id}>
              <TodoItem todo={todo} onEdit={handleEdit} />
            </li>
          ))}
        </ul>
      )}

      {/* Loading create indicator */}
      {loading.create && (
        <div className="create-loading-toast">
          <span className="spinner spinner-sm" /> Menambahkan todo ke server...
        </div>
      )}

      {/* Modal Form */}
      {showForm && (
        <TodoForm
          editTodo={editTodo}
          onClose={handleClose}
        />
      )}
    </div>
  );
}
