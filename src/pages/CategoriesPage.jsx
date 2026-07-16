import { Code2, Palette, BriefcaseBusiness, Users, UserRound } from 'lucide-react';
import TaskTable from '../components/TaskTable';

const icons = { Design: Palette, Development: Code2, Work: BriefcaseBusiness, Meeting: Users, Personal: UserRound };

export default function CategoriesPage({ tasks, actions }) {
  const categories = [...new Set(tasks.map((task) => task.category))];
  return (
    <div className="single-column-page">
      <div className="page-heading"><div><span className="eyebrow">Organize work</span><h1>Categories</h1><p>View tasks grouped by work type.</p></div></div>
      <div className="category-card-grid">
        {categories.map((category) => {
          const Icon = icons[category] ?? BriefcaseBusiness;
          const count = tasks.filter((task) => task.category === category).length;
          return <article className="panel category-card" key={category}><div className="category-icon"><Icon size={23} /></div><h3>{category}</h3><p>{count} task{count === 1 ? '' : 's'}</p></article>;
        })}
      </div>
      <section className="panel tasks-panel"><div className="panel-heading compact"><h2>All Categorized Tasks</h2></div><TaskTable tasks={tasks} actions={actions} /></section>
    </div>
  );
}
