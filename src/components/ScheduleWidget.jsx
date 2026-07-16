export default function ScheduleWidget() {
  const items = [
    { time: '09:00 AM', title: 'UI Design Review', range: '09:00 – 10:00 AM', tone: 'purple' },
    { time: '11:00 AM', title: 'Team Standup', range: '11:00 – 11:30 AM', tone: 'orange' },
    { time: '02:00 PM', title: 'Client Meeting', range: '02:00 – 03:30 PM', tone: 'green' },
  ];

  return (
    <section className="panel schedule-widget">
      <div className="panel-heading compact">
        <h3>Today’s Schedule</h3>
        <button className="text-button">View all</button>
      </div>
      <div className="schedule-list">
        {items.map((item) => (
          <div className="schedule-item" key={item.title}>
            <span className="schedule-time">{item.time}</span>
            <span className={`schedule-dot ${item.tone}`} />
            <div>
              <strong>{item.title}</strong>
              <small>{item.range}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
