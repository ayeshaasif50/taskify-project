import { useMemo, useState } from 'react';
import { Filter, Plus } from 'lucide-react';
import TaskTable from '../components/TaskTable';

export default function TasksPage({ tasks, allTasks, actions }) {
  const [status, setStatus] = useState('All');
  const [priority, setPriority] = useState('All');
  const [sort, setSort] = useState('latest');

  const visibleTasks = useMemo(() => {
    let result = [...tasks];
    if (status === 'Completed') result = result.filter((task) => task.completed);
    if (status === 'In Progress') result = result.filter((task) => !task.completed && task.status === 'In Progress');
    if (status === 'Pending') result = result.filter((task) => !task.completed && task.status === 'Pending');
    if (priority !== 'All') result = result.filter((task) => task.priority === priority);
    result.sort((a, b) => sort === 'oldest'
      ? new Date(a.dueDate) - new Date(b.dueDate)
      : new Date(b.dueDate) - new Date(a.dueDate));
    return result;
  }, [tasks, status, priority, sort]);

  return (
    <div className="single-column-page">
      <div className="page-heading split">
        <div><span className="eyebrow">Task workspace</span><h1>All Tasks</h1><p>Manage, prioritize and complete your daily work.</p></div>
        <button className="primary-button" onClick={actions.onAdd}><Plus size={18} /> Add New Task</button>
      </div>

      <section className="panel filter-panel">
        <div className="filter-title"><Filter size={18} /><strong>Filters</strong></div>
        <div className="filter-controls">
          <div className="segmented-control">
            {['All', 'In Progress', 'Pending', 'Completed'].map((item) => (
              <button key={item} className={status === item ? 'active' : ''} onClick={() => setStatus(item)}>{item}</button>
            ))}
          </div>
          <select value={priority} onChange={(event) => setPriority(event.target.value)} aria-label="Filter by priority">
            <option>All</option><option>High</option><option>Medium</option><option>Low</option>
          </select>
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort tasks">
            <option value="latest">Sort: Latest</option><option value="oldest">Sort: Oldest</option>
          </select>
        </div>
      </section>

      <section className="panel tasks-panel large-list">
        <div className="panel-heading compact">
          <h2>{status} Tasks</h2>
          <span className="result-count">{visibleTasks.length} results</span>
        </div>
        <TaskTable tasks={visibleTasks} actions={actions} showDescription />
      </section>

      <section className="summary-strip">
        <span><strong>{allTasks.length}</strong>Total</span>
        <span><strong>{allTasks.filter((task) => task.completed).length}</strong>Completed</span>
        <span><strong>{allTasks.filter((task) => !task.completed).length}</strong>Active</span>
      </section>
    </div>
  );
}
