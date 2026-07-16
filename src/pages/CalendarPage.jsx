import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import TaskTable from '../components/TaskTable';

export default function CalendarPage({ tasks, actions }) {
  const [selectedDay, setSelectedDay] = useState(16);
  const days = Array.from({ length: 31 }, (_, index) => index + 1);
  const selectedTasks = useMemo(() => tasks.filter((task) => Number(task.dueDate.slice(-2)) === selectedDay), [tasks, selectedDay]);

  return (
    <div className="single-column-page">
      <div className="page-heading split">
        <div><span className="eyebrow">Plan ahead</span><h1>Calendar</h1><p>See deadlines and organize your schedule by date.</p></div>
        <button className="primary-button" onClick={actions.onAdd}><Plus size={18} /> Add Task</button>
      </div>
      <div className="calendar-page-grid">
        <section className="panel large-calendar">
          <div className="panel-heading">
            <div><span className="eyebrow">Monthly view</span><h2>July 2026</h2></div>
            <div className="calendar-nav"><button className="icon-button"><ChevronLeft size={18} /></button><button className="icon-button"><ChevronRight size={18} /></button></div>
          </div>
          <div className="month-weekdays">{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => <span key={day}>{day}</span>)}</div>
          <div className="month-grid">
            {Array.from({ length: 3 }).map((_, index) => <span className="month-cell muted" key={`blank-${index}`} />)}
            {days.map((day) => {
              const count = tasks.filter((task) => Number(task.dueDate.slice(-2)) === day).length;
              return (
                <button key={day} className={`month-cell ${selectedDay === day ? 'selected' : ''}`} onClick={() => setSelectedDay(day)}>
                  <strong>{day}</strong>
                  {count ? <span>{count} task{count > 1 ? 's' : ''}</span> : null}
                </button>
              );
            })}
          </div>
        </section>
        <section className="panel selected-date-panel">
          <div className="panel-heading compact"><h3>July {selectedDay}</h3><span className="result-count">{selectedTasks.length} tasks</span></div>
          <TaskTable tasks={selectedTasks} actions={actions} showDescription />
        </section>
      </div>
    </div>
  );
}
