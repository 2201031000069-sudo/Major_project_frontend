export default function ReadmeAnalysisCard({ data }) {
  if (!data) return null;

  const score = data.readme_score ?? 0;
  const sections = data.sections || {};
  const stats = {
    length: data.length ?? 0,
    links: data.links ?? 0,
  };

  const checklistItems = [
    { label: "Installation Guide", key: "installation", icon: "📦" },
    { label: "Usage Examples", key: "usage", icon: "💡" },
    { label: "API Documentation", key: "api", icon: "📘" },
    { label: "License Info", key: "license", icon: "⚖️" },
    { label: "Contributing Guide", key: "contributing", icon: "🤝" },
  ];

  return (
    <div className="card">
      <h2>📄 README Analysis</h2>

      {/* Score badge */}
      <div className="readme-score-badge">
        <div className="score-circle">
          <span className="score-number">{score}</span>
          <span className="score-max">/100</span>
        </div>
        <span className="score-label">Quality Score</span>
      </div>

      {/* Checklist */}
      <div className="section">
        <h3>Documentation Coverage</h3>
        <div className="checklist-grid">
          {checklistItems.map((item) => {
            const hasSection = sections[item.key] === true;
            return (
              <div key={item.key} className={`checklist-item ${hasSection ? "check-yes" : "check-no"}`}>
                <span className="check-icon">{item.icon}</span>
                <span className="check-label">{item.label}</span>
                <span className="check-status">{hasSection ? "✓" : "✗"}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Stats */}
      <div className="readme-stats">
        <div className="readme-stat">
          <span className="stat-label">Length</span>
          <span className="stat-value">{stats.length} chars</span>
        </div>
        <div className="readme-stat">
          <span className="stat-label">Links</span>
          <span className="stat-value">{stats.links}</span>
        </div>
      </div>
    </div>
  );
}
