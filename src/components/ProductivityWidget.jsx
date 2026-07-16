export default function ProductivityWidget({ value = 72 }) {
  return (
    <section className="panel productivity-widget">
      <div className="panel-heading compact"><h3>Productivity</h3><span className="select-chip">This Week</span></div>
      <div className="productivity-content">
        <div className="progress-ring" style={{ '--progress': `${value * 3.6}deg` }}>
          <div><strong>{value}%</strong><span>Complete</span></div>
        </div>
        <div>
          <strong>Great Progress! 🎉</strong>
          <p>You’re more productive than last week.</p>
          <button className="text-button">View Reports →</button>
        </div>
      </div>
    </section>
  );
}
