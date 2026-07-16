import { useState } from 'react';
import { CalendarDays, FolderKanban, Plus, Trash2 } from 'lucide-react';

export default function ProjectsPage({ projects, setProjects, notify }) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [client, setClient] = useState('');

  const addProject = (event) => {
    event.preventDefault();
    if (!name.trim()) return;
    setProjects((current) => [{
      id: crypto.randomUUID(), name: name.trim(), client: client.trim() || 'Internal', progress: 0, status: 'Planning', dueDate: '2026-08-15',
    }, ...current]);
    setName(''); setClient(''); setShowForm(false); notify('Project created successfully.');
  };

  return (
    <div className="single-column-page">
      <div className="page-heading split">
        <div><span className="eyebrow">Portfolio</span><h1>Projects</h1><p>Track major deliverables, clients and project progress.</p></div>
        <button className="primary-button" onClick={() => setShowForm((value) => !value)}><Plus size={18} /> New Project</button>
      </div>

      {showForm ? (
        <form className="panel inline-project-form" onSubmit={addProject}>
          <label className="field"><span>Project name</span><input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Customer support app" /></label>
          <label className="field"><span>Client</span><input value={client} onChange={(event) => setClient(event.target.value)} placeholder="Client or internal team" /></label>
          <button className="primary-button" type="submit">Create Project</button>
        </form>
      ) : null}

      <div className="project-grid">
        {projects.map((project) => (
          <article className="panel project-card" key={project.id}>
            <div className="project-card-top">
              <div className="project-icon"><FolderKanban size={23} /></div>
              <button className="icon-button small danger" onClick={() => { setProjects((items) => items.filter((item) => item.id !== project.id)); notify('Project removed.', 'info'); }}><Trash2 size={17} /></button>
            </div>
            <span className={`status-chip ${project.status.toLowerCase().replace(' ', '-')}`}>{project.status}</span>
            <h3>{project.name}</h3>
            <p>{project.client}</p>
            <div className="progress-meta"><span>Progress</span><strong>{project.progress}%</strong></div>
            <div className="progress-track"><span style={{ width: `${project.progress}%` }} /></div>
            <div className="project-footer"><CalendarDays size={16} /> Due {project.dueDate}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
