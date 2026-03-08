import StatItem from "./StatItem";

export default function CodeStatsCard({ data }) {
  if (!data) return null;

  const stats = {
    functions: data.functions ?? 0,
    classes: data.classes ?? 0,
    docstrings: data.docstrings ?? 0,
    todos: data.todos ?? 0,
  };

  return (
    <div className="card">
      <h2>💻 Code Statistics</h2>

      <div className="code-stats-grid">
        <StatItem label="Functions" value={stats.functions} icon="🔧" />
        <StatItem label="Classes" value={stats.classes} icon="📦" />
        <StatItem label="Docstrings" value={stats.docstrings} icon="📝" />
        <StatItem label="TODOs" value={stats.todos} icon="⚠️" />
      </div>
    </div>
  );
}
