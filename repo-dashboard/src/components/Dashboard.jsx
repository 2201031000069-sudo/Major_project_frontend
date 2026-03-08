import { useEffect, useState } from "react";
import api from "../api/api";

export default function Dashboard({ owner, repo }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch dashboard data when owner or repo changes
  useEffect(() => {
    if (!owner || !repo) return;

    setLoading(true);
    setError("");
    setData(null);

    api
      .get(`/api/dashboard/${owner}/${repo}`)
      .then((res) => {
        if (res.data && typeof res.data === "object") {
          setData(res.data);
        }
      })
      .catch(() => setError("Failed to load dashboard data"))
      .finally(() => setLoading(false));
  }, [owner, repo]);

  if (!owner || !repo) return null;

  return (
    <div className="card">
      <h2>Dashboard</h2>

      {loading && <p className="loading">Loading dashboard...</p>}
      {error && <p className="error">{error}</p>}

      {data && (
        <>
          {/* Score cards row */}
          <div className="metrics-grid">
            <div className="metric-card highlight-green">
              <div className="metric-label">Score</div>
              <div className="metric-value">{data.score}</div>
            </div>

            <div className="metric-card highlight-yellow">
              <div className="metric-label">Grade</div>
              <div className="metric-value">{data.grade}</div>
            </div>

            <div className="metric-card">
              <div className="metric-label">Files</div>
              <div className="metric-value">{data.repo_card?.files ?? "—"}</div>
            </div>

            <div className="metric-card">
              <div className="metric-label">Functions</div>
              <div className="metric-value">{data.repo_card?.functions ?? "—"}</div>
            </div>

            <div className="metric-card">
              <div className="metric-label">Classes</div>
              <div className="metric-value">{data.repo_card?.classes ?? "—"}</div>
            </div>

            <div className="metric-card">
              <div className="metric-label">Contributors</div>
              <div className="metric-value">{data.repo_card?.contributors ?? "—"}</div>
            </div>
          </div>

          {/* Breakdown */}
          {data.breakdown && typeof data.breakdown === "object" && (
            <div className="section">
              <h3>Quality Breakdown</h3>
              <div className="breakdown-grid">
                {Object.entries(data.breakdown).map(([key, val]) => (
                  <div key={key} className="breakdown-item">
                    <span className="breakdown-label">{key.replace(/_/g, " ")}</span>
                    <div className="bar-bg">
                      <div
                        className="bar-fill"
                        style={{ width: `${Math.min(val, 100)}%` }}
                      />
                    </div>
                    <span className="breakdown-val">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Risks */}
          {Array.isArray(data.risks) && data.risks.length > 0 && (
            <div className="section">
              <h3>⚠ Risks</h3>
              {data.risks.map((risk, i) => (
                <div key={i} className="risk-card">
                  ⚠️ {risk}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}