export default function StatItem({ label, value, icon }) {
  return (
    <div className="stat-item-box">
      {icon && <span className="stat-icon-large">{icon}</span>}
      <div className="stat-content">
        <div className="stat-label-small">{label}</div>
        <div className="stat-value-large">{value ?? "—"}</div>
      </div>
    </div>
  );
}
