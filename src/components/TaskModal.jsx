import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const defaultTask = {
  title: '',
  description: '',
  category: 'Work',
  priority: 'Medium',
  status: 'Pending',
  dueDate: new Date().toISOString().slice(0, 10),
  completed: false,
};

export default function TaskModal({ task, onClose, onSave }) {
  const [form, setForm] = useState(task ?? defaultTask);
  const [error, setError] = useState('');

  useEffect(() => {
    const listener = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, [onClose]);

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const submit = (event) => {
    event.preventDefault();
    if (!form.title.trim()) {
      setError('Task title is required.');
      return;
    }
    const completed = form.status === 'Completed';
    onSave({ ...form, title: form.title.trim(), completed });
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="task-modal-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="eyebrow">Task details</span>
            <h2 id="task-modal-title">{task ? 'Edit Task' : 'Add New Task'}</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close modal"><X size={20} /></button>
        </div>

        <form onSubmit={submit} className="task-form">
          <label className="field full">
            <span>Task title</span>
            <input value={form.title} onChange={(event) => update('title', event.target.value)} placeholder="What needs to be done?" autoFocus />
          </label>
          <label className="field full">
            <span>Description</span>
            <textarea value={form.description} onChange={(event) => update('description', event.target.value)} placeholder="Add a short task description..." rows="4" />
          </label>
          <label className="field">
            <span>Category</span>
            <select value={form.category} onChange={(event) => update('category', event.target.value)}>
              <option>Work</option>
              <option>Design</option>
              <option>Development</option>
              <option>Meeting</option>
              <option>Personal</option>
            </select>
          </label>
          <label className="field">
            <span>Priority</span>
            <select value={form.priority} onChange={(event) => update('priority', event.target.value)}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>
          <label className="field">
            <span>Status</span>
            <select value={form.status} onChange={(event) => update('status', event.target.value)}>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </label>
          <label className="field">
            <span>Due date</span>
            <input type="date" value={form.dueDate} onChange={(event) => update('dueDate', event.target.value)} />
          </label>
          {error ? <p className="form-error full">{error}</p> : null}
          <div className="modal-actions full">
            <button type="button" className="secondary-button" onClick={onClose}>Cancel</button>
            <button type="submit" className="primary-button">{task ? 'Save Changes' : 'Add Task'}</button>
          </div>
        </form>
      </section>
    </div>
  );
}
