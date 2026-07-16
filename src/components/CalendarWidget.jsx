import { ChevronLeft, ChevronRight } from 'lucide-react';

const week = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const days = [28, 29, 30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 1];

export default function CalendarWidget() {
  return (
    <section className="panel calendar-widget">
      <div className="panel-heading compact">
        <h3>July 2026</h3>
        <div className="calendar-nav">
          <button className="icon-button small"><ChevronLeft size={17} /></button>
          <button className="icon-button small"><ChevronRight size={17} /></button>
        </div>
      </div>
      <div className="calendar-grid week-row">
        {week.map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}
      </div>
      <div className="calendar-grid">
        {days.map((day, index) => (
          <button key={`${day}-${index}`} className={`${index < 3 || index > 33 ? 'muted' : ''} ${day === 16 && index > 3 ? 'selected' : ''}`}>
            {day}
          </button>
        ))}
      </div>
    </section>
  );
}
