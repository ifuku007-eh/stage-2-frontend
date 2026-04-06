import { useState, useEffect, type FormEvent } from 'react';
import type { Todo, CreateTodoInput } from '../types';
import { useTodo } from '../context/TodoContext';

interface Props {
  editTodo?: Todo | null;
  onClose: () => void;
}

export function TodoForm({ editTodo, onClose }: Props) {
  const { createTodo, updateTodo, loading } = useTodo();

  // Controlled form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<{ title?: string }>({});

  const isEditing = !!editTodo;
  const isSubmitting = isEditing
    ? loading.update.has(editTodo!.id)
    : loading.create;

  // Populate form when editing
  useEffect(() => {
    if (editTodo) {
      setTitle(editTodo.title);
      setDescription(editTodo.description);
    } else {
      setTitle('');
      setDescription('');
    }
    setErrors({});
  }, [editTodo]);

  function validate(): boolean {
    const newErrors: { title?: string } = {};
    if (!title.trim()) newErrors.title = 'Judul tidak boleh kosong';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const input: CreateTodoInput = { title: title.trim(), description: description.trim() };

    if (isEditing && editTodo) {
      await updateTodo(editTodo.id, input);
    } else {
      await createTodo(input);
    }
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEditing ? '✏️ Edit Todo' : '➕ Todo Baru'}</h2>
          <button className="btn-close" onClick={onClose} aria-label="Tutup">✕</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Judul <span className="required">*</span>
            </label>
            <input
              id="title"
              type="text"
              className={`form-input ${errors.title ? 'input-error' : ''}`}
              value={title}
              onChange={e => {
                setTitle(e.target.value);
                if (errors.title) setErrors({});
              }}
              placeholder="Masukkan judul todo..."
              autoFocus
              disabled={isSubmitting}
            />
            {errors.title && <span className="error-msg">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">Deskripsi</label>
            <textarea
              id="description"
              className="form-input form-textarea"
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Tambahkan deskripsi (opsional)..."
              rows={3}
              disabled={isSubmitting}
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Batal
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="btn-loading">
                  <span className="spinner" /> {isEditing ? 'Menyimpan...' : 'Menambahkan...'}
                </span>
              ) : (
                isEditing ? 'Simpan Perubahan' : 'Tambah Todo'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
