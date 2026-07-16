import {
  BarChart3,
  CalendarDays,
  CircleHelp,
  ClipboardCheck,
  FolderKanban,
  LayoutDashboard,
  ListTodo,
  Settings,
  Tags,
  Users,
  X,
  Flag,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navigation = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/tasks', label: 'Tasks', icon: ListTodo },
  { to: '/projects', label: 'Projects', icon: FolderKanban, badge: 3 },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
];

const secondary = [
  { to: '/categories', label: 'Categories', icon: Tags },
  { to: '/priorities', label: 'Priorities', icon: Flag },
  { to: '/team', label: 'Team', icon: Users },
];

const bottom = [
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/help', label: 'Help & Support', icon: CircleHelp },
];

function NavGroup({ items, onClose }) {
  return items.map(({ to, label, icon: Icon, badge }) => (
    <NavLink
      key={to}
      to={to}
      onClick={onClose}
      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
    >
      <Icon size={20} strokeWidth={1.9} />
      <span>{label}</span>
      {badge ? <span className="nav-badge">{badge}</span> : null}
    </NavLink>
  ));
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark"><ClipboardCheck size={27} /></div>
          <span>Taskify</span>
          <button className="icon-button sidebar-close" onClick={onClose} aria-label="Close sidebar">
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <NavGroup items={navigation} onClose={onClose} />
          <div className="nav-divider" />
          <NavGroup items={secondary} onClose={onClose} />
          <div className="nav-divider" />
          <NavGroup items={bottom} onClose={onClose} />
        </nav>

        <div className="profile-card">
          <div className="avatar avatar-lg">AA</div>
          <div>
            <strong>Ayesha Asif</strong>
            <small>Frontend AI Intern</small>
          </div>
        </div>
      </aside>
      {open ? <button className="sidebar-backdrop" onClick={onClose} aria-label="Close menu" /> : null}
    </>
  );
}
