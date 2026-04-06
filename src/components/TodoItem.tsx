import type { Todo } from '../types';
import { useTodo } from '../context/TodoContext';

interface Props {
  todo: Todo;
  onEdit: (todo: Todo) => void;
}

export function TodoItem({ todo, onEdit }: Props) {
  const { deleteTodo, toggleComplete, loading } = useTodo();

  const isUpdating = loading.update.has(todo.id);
  const isDeleting = loading.delete.has(todo.id) || todo._deleting;
  const isOptimistic = todo._optimistic;

  const formattedDate = new Date(todo.createdAt).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div
      className={[
        'todo-item',
        todo.completed ? 'todo-completed' : '',
        isDeleting ? 'todo-deleting' : '',
        isOptimistic ? 'todo-optimistic' : '',
      ].filter(Boolean).join(' ')}
    >
      {/* Optimistic badge */}
      {isOptimistic && (
        <span className="optimistic-badge">⏳ Menyinkron...</span>
      )}

      <div className="todo-main">
        {/* Checkbox toggle */}
        <button
          className={`todo-check ${todo.completed ? 'checked' : ''}`}
          onClick={() => toggleComplete(todo.id)}
          disabled={isUpdating || isDeleting}
          aria-label={todo.completed ? 'Tandai belum selesai' : 'Tandai selesai'}
        >
          {isUpdating ? (
            <span className="spinner spinner-sm" />
          ) : todo.completed ? (
            '✓'
          ) : ''}
        </button>

        {/* Content */}
        <div className="todo-content">
          <h3 className="todo-title">{todo.title}</h3>
          {todo.description && (
            <p className="todo-description">{todo.description}</p>
          )}
          <span className="todo-date">{formattedDate}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="todo-actions">
        <button
          className="btn-icon btn-edit"
          onClick={() => onEdit(todo)}
          disabled={isUpdating || isDeleting}
          aria-label="Edit todo"
          title="Edit"
        >
          ✏️
        </button>
        <button
          className="btn-icon btn-delete"
          onClick={() => deleteTodo(todo.id)}
          disabled={isDeleting}
          aria-label="Hapus todo"
          title="Hapus"
        >
          {isDeleting ? <span className="spinner spinner-sm" /> : '🗑️'}
        </button>
      </div>
    </div>
  );
}
