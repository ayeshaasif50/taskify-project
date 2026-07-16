export default function StatCard({ icon: Icon, value, label, helper, tone = 'purple' }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={23} /></div>
      <div>
        <strong>{value}</strong>
        <span>{label}</span>
        <small>{helper}</small>
      </div>
    </article>
  );
}
