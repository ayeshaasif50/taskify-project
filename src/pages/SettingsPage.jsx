export default function SettingsPage({ settings, setSettings, notify }) {
  const toggle = (key) => setSettings((current) => ({ ...current, [key]: !current[key] }));
  return (
    <div className="single-column-page settings-page">
      <div className="page-heading"><div><span className="eyebrow">Preferences</span><h1>Settings</h1><p>Personalize your Taskify experience.</p></div></div>
      <section className="panel settings-panel">
        <h2>Appearance</h2>
        <SettingRow title="Dark mode" description="Use a darker color palette across the dashboard." checked={settings.darkMode} onChange={() => toggle('darkMode')} />
        <SettingRow title="Compact mode" description="Reduce spacing to display more tasks on screen." checked={settings.compactMode} onChange={() => toggle('compactMode')} />
      </section>
      <section className="panel settings-panel">
        <h2>Notifications</h2>
        <SettingRow title="Email notifications" description="Receive project and task updates by email." checked={settings.emailNotifications} onChange={() => toggle('emailNotifications')} />
        <SettingRow title="Task reminders" description="Show reminders before a task reaches its due date." checked={settings.taskReminders} onChange={() => toggle('taskReminders')} />
      </section>
      <button className="primary-button save-settings" onClick={() => notify('Settings saved successfully.')}>Save Preferences</button>
    </div>
  );
}

function SettingRow({ title, description, checked, onChange }) {
  return <div className="setting-row"><div><strong>{title}</strong><p>{description}</p></div><button className={`switch ${checked ? 'on' : ''}`} onClick={onChange} role="switch" aria-checked={checked}><span /></button></div>;
}
