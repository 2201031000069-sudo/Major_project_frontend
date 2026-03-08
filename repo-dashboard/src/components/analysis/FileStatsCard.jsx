export default function FileStatsCard({ data }) {
  if (!data) return null;

  const totalFiles = data.total_files ?? 0;
  const filesByLanguage = data.files_by_language || {};
  const testFiles = data.test_files ?? 0;
  const docFiles = data.doc_files ?? 0;

  return (
    <div className="card">
      <h2>📁 File Statistics</h2>

      {/* Total files big number */}
      <div className="big-stat-display">
        <div className="big-stat-value">{totalFiles}</div>
        <div className="big-stat-label">Total Files</div>
      </div>

      {/* Language file counts */}
      {Object.keys(filesByLanguage).length > 0 && (
        <div className="section">
          <h3>Files by Language</h3>
          <div className="language-badges">
            {Object.entries(filesByLanguage).map(([lang, count]) => (
              <div key={lang} className="lang-badge">
                <span className="lang-name">{lang}</span>
                <span className="lang-count">{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Test and doc counts */}
      <div className="file-meta-grid">
        <div className="file-meta-item">
          <span className="meta-icon">🧪</span>
          <span className="meta-label">Test Files</span>
          <span className="meta-value">{testFiles}</span>
        </div>
        <div className="file-meta-item">
          <span className="meta-icon">📖</span>
          <span className="meta-label">Doc Files</span>
          <span className="meta-value">{docFiles}</span>
        </div>
      </div>
    </div>
  );
}
