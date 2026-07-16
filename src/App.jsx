import { useEffect, useMemo, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import TaskModal from './components/TaskModal';
import Toast from './components/Toast';
import Dashboard from './pages/Dashboard';
import TasksPage from './pages/TasksPage';
import ProjectsPage from './pages/ProjectsPage';
import CalendarPage from './pages/CalendarPage';
import ReportsPage from './pages/ReportsPage';
import CategoriesPage from './pages/CategoriesPage';
import PrioritiesPage from './pages/PrioritiesPage';
import TeamPage from './pages/TeamPage';
import SettingsPage from './pages/SettingsPage';
import HelpPage from './pages/HelpPage';
import { initialProjects, initialTasks } from './data/initialData';

const TASKS_KEY = 'taskify_tasks_v1';
const PROJECTS_KEY = 'taskify_projects_v1';
const SETTINGS_KEY = 'taskify_settings_v1';

const safeRead = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [tasks, setTasks] = useState(() => safeRead(TASKS_KEY, initialTasks));
  const [projects, setProjects] = useState(() => safeRead(PROJECTS_KEY, initialProjects));
  const [settings, setSettings] = useState(() => safeRead(SETTINGS_KEY, {
    darkMode: false,
    compactMode: false,
    emailNotifications: true,
    taskReminders: true,
  }));
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [taskModal, setTaskModal] = useState({ open: false, task: null });
  const [globalSearch, setGlobalSearch] = useState('');
  const [toast, setToast] = useState(null);

  useEffect(() => localStorage.setItem(TASKS_KEY, JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects)), [projects]);
  useEffect(() => localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)), [settings]);

  useEffect(() => {
    document.documentElement.dataset.theme = settings.darkMode ? 'dark' : 'light';
    document.documentElement.dataset.compact = settings.compactMode ? 'true' : 'false';
  }, [settings]);

  const notify = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  };

  const addTask = (task) => {
    setTasks((current) => [{ ...task, id: crypto.randomUUID() }, ...current]);
    notify('Task added successfully.');
  };

  const updateTask = (updatedTask) => {
    setTasks((current) => current.map((task) => (task.id === updatedTask.id ? updatedTask : task)));
    notify('Task updated successfully.');
  };

  const deleteTask = (taskId) => {
    setTasks((current) => current.filter((task) => task.id !== taskId));
    notify('Task deleted.', 'info');
  };

  const toggleTask = (taskId) => {
    setTasks((current) => current.map((task) => {
      if (task.id !== taskId) return task;
      const completed = !task.completed;
      return { ...task, completed, status: completed ? 'Completed' : 'In Progress' };
    }));
  };

  const openNewTask = () => setTaskModal({ open: true, task: null });
  const openEditTask = (task) => setTaskModal({ open: true, task });

  const filteredTasks = useMemo(() => {
    const query = globalSearch.trim().toLowerCase();
    if (!query) return tasks;
    return tasks.filter((task) => [task.title, task.description, task.category, task.priority, task.status]
      .some((value) => value.toLowerCase().includes(query)));
  }, [tasks, globalSearch]);

  const taskActions = {
    onAdd: openNewTask,
    onEdit: openEditTask,
    onDelete: deleteTask,
    onToggle: toggleTask,
  };

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="app-main">
        <Topbar
          search={globalSearch}
          setSearch={setGlobalSearch}
          onMenu={() => setSidebarOpen(true)}
          onAddTask={openNewTask}
          settings={settings}
          setSettings={setSettings}
        />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard tasks={filteredTasks} allTasks={tasks} actions={taskActions} />} />
            <Route path="/tasks" element={<TasksPage tasks={filteredTasks} allTasks={tasks} actions={taskActions} />} />
            <Route path="/projects" element={<ProjectsPage projects={projects} setProjects={setProjects} notify={notify} />} />
            <Route path="/calendar" element={<CalendarPage tasks={tasks} actions={taskActions} />} />
            <Route path="/reports" element={<ReportsPage tasks={tasks} projects={projects} />} />
            <Route path="/categories" element={<CategoriesPage tasks={tasks} actions={taskActions} />} />
            <Route path="/priorities" element={<PrioritiesPage tasks={tasks} actions={taskActions} />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/settings" element={<SettingsPage settings={settings} setSettings={setSettings} notify={notify} />} />
            <Route path="/help" element={<HelpPage />} />
          </Routes>
        </main>
      </div>

      {taskModal.open && (
        <TaskModal
          task={taskModal.task}
          onClose={() => setTaskModal({ open: false, task: null })}
          onSave={(task) => {
            if (task.id) updateTask(task);
            else addTask(task);
            setTaskModal({ open: false, task: null });
          }}
        />
      )}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
