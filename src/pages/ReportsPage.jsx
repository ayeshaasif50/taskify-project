import { CheckCircle2, Clock3, TrendingUp, Trophy } from 'lucide-react';
import StatCard from '../components/StatCard';

export default function ReportsPage({ tasks, projects }) {
  const completed = tasks.filter((task) => task.completed).length;
  const rate = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const bars = [58, 72, 65, 88, 76, 94, rate];
  const categoryMap = tasks.reduce((map, task) => ({ ...map, [task.category]: (map[task.category] ?? 0) + 1 }), {});

  return (
    <div className="single-column-page">
      <div className="page-heading"><div><span className="eyebrow">Analytics</span><h1>Reports</h1><p>Understand workload, progress and productivity trends.</p></div></div>
      <div className="stats-grid reports-stats">
        <StatCard icon={CheckCircle2} value={`${rate}%`} label="Completion Rate" helper="Current task completion" tone="green" />
        <StatCard icon={Clock3} value={tasks.filter((task) => !task.completed).length} label="Open Tasks" helper="Pending and in progress" tone="orange" />
        <StatCard icon={TrendingUp} value="+18%" label="Weekly Growth" helper="Compared with last week" tone="purple" />
        <StatCard icon={Trophy} value={projects.filter((project) => project.status === 'Completed').length} label="Projects Done" helper="Successfully delivered" tone="red" />
      </div>
      <div className="reports-grid">
        <section className="panel chart-panel">
          <div className="panel-heading compact"><h2>Weekly Productivity</h2><span className="select-chip">This Week</span></div>
          <div className="bar-chart">
            {bars.map((value, index) => (
              <div className="bar-column" key={index}><span className="bar-value">{value}%</span><div className="bar-track"><span style={{ height: `${value}%` }} /></div><small>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}</small></div>
            ))}
          </div>
        </section>
        <section className="panel chart-panel">
          <div className="panel-heading compact"><h2>Task Categories</h2><span className="select-chip">All Time</span></div>
          <div className="category-report-list">
            {Object.entries(categoryMap).map(([category, count]) => (
              <div key={category}><div className="progress-meta"><span>{category}</span><strong>{count}</strong></div><div className="progress-track"><span style={{ width: `${Math.min(100, count * 18)}%` }} /></div></div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
