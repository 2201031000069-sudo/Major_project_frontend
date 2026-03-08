export default function LanguagesCard({ data }) {
  if (!data || typeof data !== "object") return null;

  const languages = Object.entries(data).map(([name, percentage]) => ({
    name,
    percentage: typeof percentage === "number" ? percentage : parseFloat(percentage) || 0,
  }));

  // Sort by percentage descending
  languages.sort((a, b) => b.percentage - a.percentage);

  if (languages.length === 0) return null;

  return (
    <div className="card">
      <h2>🌐 Languages</h2>

      <div className="languages-list">
        {languages.map((lang) => (
          <div key={lang.name} className="language-bar-item">
            <div className="language-bar-header">
              <span className="language-name">{lang.name}</span>
              <span className="language-percentage">{lang.percentage.toFixed(1)}%</span>
            </div>
            <div className="language-bar-bg">
              <div
                className="language-bar-fill"
                style={{ width: `${lang.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
