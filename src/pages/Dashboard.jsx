import { CheckCircle2, ClipboardList, Clock3, Flag, FolderKanban, Plus, CalendarDays, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import TaskTable from '../components/TaskTable';
import CalendarWidget from '../components/CalendarWidget';
import ScheduleWidget from '../components/ScheduleWidget';
import ProductivityWidget from '../components/ProductivityWidget';

export default function Dashboard({ tasks, allTasks, actions }) {
  const completed = allTasks.filter((task) => task.completed).length;
  const inProgress = allTasks.filter((task) => !task.completed && task.status === 'In Progress').length;
  const overdue = allTasks.filter((task) => !task.completed && new Date(task.dueDate) < new Date('2026-07-16')).length;
  const productivity = allTasks.length ? Math.round((completed / allTasks.length) * 100) : 0;

  return (
    <div className="dashboard-grid">
      <section className="dashboard-main-column">
        <div className="page-heading">
          <div>
            <h1>Hi, Ayesha! 👋</h1>
            <p>Let’s organize your tasks and be productive today.</p>
          </div>
        </div>

        <section className="hero-card">
          <div>
            <span className="eyebrow">Smart daily planning</span>
            <h2>Today’s Plan</h2>
            <p>You have {allTasks.filter((task) => !task.completed).length} active tasks scheduled.</p>
            <Link className="primary-button inline-button" to="/calendar">View Schedule →</Link>
          </div>
          <div className="hero-illustration" aria-hidden="true">
            <div className="illustration-orbit orbit-one" />
            <div className="illustration-orbit orbit-two" />
            <div className="illustration-person">
              <div className="person-head" />
              <div className="person-body" />
              <div className="person-leg leg-one" />
              <div className="person-leg leg-two" />
            </div>
            <div className="illustration-card card-a" />
            <div className="illustration-card card-b" />
            <div className="illustration-card card-c" />
          </div>
        </section>

        <div className="stats-grid">
          <StatCard icon={ClipboardList} value={allTasks.length} label="Total Tasks" helper="All tasks" tone="purple" />
          <StatCard icon={Clock3} value={inProgress} label="In Progress" helper="Active work" tone="orange" />
          <StatCard icon={CheckCircle2} value={completed} label="Completed" helper={`${productivity}% of tasks`} tone="green" />
          <StatCard icon={Flag} value={overdue} label="Overdue" helper="Need attention" tone="red" />
        </div>

        <section className="panel tasks-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">Focus list</span>
              <h2>My Tasks</h2>
            </div>
            <button className="primary-button" onClick={actions.onAdd}><Plus size={18} /> Add Task</button>
          </div>
          <TaskTable tasks={tasks} actions={actions} limit={6} />
          <div className="panel-footer">
            <span>Showing {Math.min(tasks.length, 6)} of {tasks.length} tasks</span>
            <Link className="text-button" to="/tasks">View All Tasks →</Link>
          </div>
        </section>
      </section>

      <aside className="dashboard-side-column">
        <CalendarWidget />
        <ScheduleWidget />
        <section className="panel quick-actions-panel">
          <div className="panel-heading compact"><h3>Quick Actions</h3></div>
          <div className="quick-actions-grid">
            <button onClick={actions.onAdd}><Plus size={22} /><span>Add Task</span></button>
            <Link to="/projects"><FolderKanban size={22} /><span>Add Project</span></Link>
            <Link to="/calendar"><CalendarDays size={22} /><span>View Calendar</span></Link>
            <Link to="/reports"><BarChart3 size={22} /><span>Generate Report</span></Link>
          </div>
        </section>
        <ProductivityWidget value={productivity} />
      </aside>
    </div>
  );
}
