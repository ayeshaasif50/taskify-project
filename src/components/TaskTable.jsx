import { CalendarDays, Check, Pencil, Trash2 } from 'lucide-react';

const categoryClass = (category) => category.toLowerCase().replaceAll(' ', '-');

export default function TaskTable({ tasks, actions, limit, showDescription = false }) {
  const visibleTasks = typeof limit === 'number' ? tasks.slice(0, limit) : tasks;

  if (!visibleTasks.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><Check size={28} /></div>
        <h3>No tasks found</h3>
        <p>Try another search/filter or add a new task.</p>
        <button className="primary-button" onClick={actions.onAdd}>Add Task</button>
      </div>
    );
  }

  return (
    <div className="task-list">
      {visibleTasks.map((task) => (
        <article className={`task-row ${task.completed ? 'completed' : ''}`} key={task.id}>
          <button
            className={`task-check ${task.completed ? 'checked' : ''}`}
            onClick={() => actions.onToggle(task.id)}
            aria-label={task.completed ? `Mark ${task.title} incomplete` : `Mark ${task.title} complete`}
          >
            {task.completed ? <Check size={15} /> : null}
          </button>
          <div className="task-copy">
            <strong>{task.title}</strong>
            {showDescription ? <p>{task.description}</p> : null}
          </div>
          <span className={`category-pill ${categoryClass(task.category)}`}>{task.category}</span>
          <span className="task-date"><CalendarDays size={15} /> {task.dueDate}</span>
          <span className={`priority-pill ${task.priority.toLowerCase()}`}>{task.priority}</span>
          <div className="row-actions">
            <button className="icon-button small" onClick={() => actions.onEdit(task)} aria-label={`Edit ${task.title}`}>
              <Pencil size={17} />
            </button>
            <button className="icon-button small danger" onClick={() => actions.onDelete(task.id)} aria-label={`Delete ${task.title}`}>
              <Trash2 size={17} />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
