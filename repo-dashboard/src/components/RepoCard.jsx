import { useNavigate } from "react-router-dom";

export default function RepoCard({ repo, owner }) {
  const navigate = useNavigate();

  // Safe field extraction with fallbacks
  const repoName = repo?.name || repo?.full_name || "Unknown";
  const repoDesc = repo?.description || "No description available";
  const repoUrl = repo?.html_url || repo?.url || "#";
  const language = repo?.language || null;
  const stars = repo?.stars || repo?.stargazers_count || 0;
  const forks = repo?.forks || repo?.forks_count || 0;

  // Handle Analyze button click
  const handleAnalyze = () => {
    console.log("🔍 Analyze clicked:", owner, "/", repoName);
    navigate(`/analyze/${owner}/${repoName}`);
  };

  // Handle PDF download
  const handleDownloadPdf = () => {
    console.log("📄 PDF clicked:", owner, "/", repoName);
    window.open(`http://127.0.0.1:8000/api/pdf/${owner}/${repoName}`, "_blank");
  };

  return (
    <div className="repo-card-premium">
      <div className="repo-card-content">
        {/* Header with name and language badge */}
        <div className="repo-card-header">
          <h3 className="repo-card-name">{repoName}</h3>
          {language && <span className="repo-badge">{language}</span>}
        </div>

        {/* Description with 3-line clamp */}
        <p className="repo-card-desc">{repoDesc}</p>

        {/* Stats row */}
        <div className="repo-card-meta">
          <div className="repo-card-stats">
            {stars > 0 && (
              <span className="stat-item">
                <span className="stat-icon">⭐</span>
                <span className="stat-count">{stars}</span>
              </span>
            )}
            {forks > 0 && (
              <span className="stat-item">
                <span className="stat-icon">🍴</span>
                <span className="stat-count">{forks}</span>
              </span>
            )}
          </div>
          {repoUrl !== "#" && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="repo-card-link"
              title="View on GitHub"
            >
              <span>🔗</span>
            </a>
          )}
        </div>
      </div>

      {/* Footer buttons - always at bottom */}
      <div className="repo-card-footer">
        <button className="repo-btn repo-btn-primary" onClick={handleAnalyze}>
          🔍 Analyze
        </button>
        <button className="repo-btn repo-btn-secondary" onClick={handleDownloadPdf}>
          📄 PDF
        </button>
      </div>
    </div>
  );
}
