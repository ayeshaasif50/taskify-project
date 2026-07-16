import { Bell, Menu, Moon, Plus, Search, Sun } from 'lucide-react';

export default function Topbar({ search, setSearch, onMenu, onAddTask, settings, setSettings }) {
  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" onClick={onMenu} aria-label="Open menu">
        <Menu size={22} />
      </button>
      <div className="search-wrap">
        <Search size={19} />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search tasks..."
          aria-label="Search tasks"
        />
      </div>
      <div className="topbar-actions">
        <button className="icon-button notification-button" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-dot" />
        </button>
        <button
          className="icon-button"
          aria-label="Toggle color theme"
          onClick={() => setSettings((current) => ({ ...current, darkMode: !current.darkMode }))}
        >
          {settings.darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className="primary-button top-add-button" onClick={onAddTask}>
          <Plus size={18} />
          <span>Add Task</span>
        </button>
      </div>
    </header>
  );
}
