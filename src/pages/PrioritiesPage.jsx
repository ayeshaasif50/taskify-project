import TaskTable from '../components/TaskTable';

export default function PrioritiesPage({ tasks, actions }) {
  return (
    <div className="single-column-page">
      <div className="page-heading"><div><span className="eyebrow">Focus control</span><h1>Priorities</h1><p>Review tasks based on urgency and importance.</p></div></div>
      <div className="priority-summary-grid">
        {['High', 'Medium', 'Low'].map((priority) => (
          <article className={`panel priority-summary ${priority.toLowerCase()}`} key={priority}>
            <span>{priority} Priority</span><strong>{tasks.filter((task) => task.priority === priority).length}</strong><p>Tasks requiring {priority.toLowerCase()} attention.</p>
          </article>
        ))}
      </div>
      {['High', 'Medium', 'Low'].map((priority) => (
        <section className="panel tasks-panel priority-section" key={priority}><div className="panel-heading compact"><h2>{priority} Priority</h2></div><TaskTable tasks={tasks.filter((task) => task.priority === priority)} actions={actions} /></section>
      ))}
    </div>
  );
}
