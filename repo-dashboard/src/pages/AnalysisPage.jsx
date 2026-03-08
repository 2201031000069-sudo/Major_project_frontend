import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";
import ReadmeAnalysisCard from "../components/analysis/ReadmeAnalysisCard";
import FileStatsCard from "../components/analysis/FileStatsCard";
import CodeStatsCard from "../components/analysis/CodeStatsCard";
import LanguagesCard from "../components/analysis/LanguagesCard";
import AIFeedbackCard from "../components/analysis/AIFeedbackCard";
import FeatureChecklistCard from "../components/analysis/FeatureChecklistCard";

export default function AnalysisPage() {
  const { owner, repo } = useParams();
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [deepData, setDeepData] = useState(null);
  const [codeData, setCodeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all analysis data on page load
  useEffect(() => {
    if (!owner || !repo) {
      setError("Missing owner or repo in URL");
      setLoading(false);
      return;
    }

    console.log("🚀 Starting analysis for:", owner, "/", repo);
    setLoading(true);
    setError("");

    // Call all three endpoints in parallel
    Promise.all([
      api.get(`/api/dashboard/${owner}/${repo}`),
      api.get(`/api/repo-deep/${owner}/${repo}`),
      api.get(`/api/repo-code/${owner}/${repo}`),
    ])
      .then(([dashRes, deepRes, codeRes]) => {
        console.log("✅ Dashboard data:", dashRes.data);
        console.log("✅ Deep analysis data:", deepRes.data);
        console.log("✅ Code metrics data:", codeRes.data);

        setDashboardData(dashRes.data);
        setDeepData(deepRes.data);
        setCodeData(codeRes.data);
      })
      .catch((err) => {
        console.error("❌ Analysis failed:", err);
        setError("Failed to load analysis data. Check console for details.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [owner, repo]);

  return (
    <div className="container">
      <header className="app-header">
        <h1>📊 Analysis Results</h1>
        <p className="subtitle">
          {owner}/{repo}
        </p>
        <button className="btn btn-outline" onClick={() => navigate("/")}>
          ← Back to Repository List
        </button>
      </header>

      {loading && (
        <div className="card">
          <div className="loading-spinner">
            <p className="loading">🔄 Running full analysis...</p>
            <p className="subtitle">Fetching dashboard, deep analysis, and code metrics</p>
          </div>
        </div>
      )}

      {error && (
        <div className="card">
          <p className="error">{error}</p>
        </div>
      )}

      {!loading && !error && (
        <>
          {/* Dashboard Section */}
          <div className="card">
            <h2>📈 Dashboard</h2>

            {dashboardData ? (
              <>
                {/* Score cards row */}
                <div className="metrics-grid">
                  <div className="metric-card highlight-green">
                    <div className="metric-label">Score</div>
                    <div className="metric-value">{dashboardData.score ?? "—"}</div>
                  </div>

                  <div className="metric-card highlight-yellow">
                    <div className="metric-label">Grade</div>
                    <div className="metric-value">{dashboardData.grade ?? "—"}</div>
                  </div>

                  <div className="metric-card">
                    <div className="metric-label">Files</div>
                    <div className="metric-value">
                      {dashboardData.repo_card?.files ?? "—"}
                    </div>
                  </div>

                  <div className="metric-card">
                    <div className="metric-label">Functions</div>
                    <div className="metric-value">
                      {dashboardData.repo_card?.functions ?? "—"}
                    </div>
                  </div>

                  <div className="metric-card">
                    <div className="metric-label">Classes</div>
                    <div className="metric-value">
                      {dashboardData.repo_card?.classes ?? "—"}
                    </div>
                  </div>

                  <div className="metric-card">
                    <div className="metric-label">Contributors</div>
                    <div className="metric-value">
                      {dashboardData.repo_card?.contributors ?? "—"}
                    </div>
                  </div>
                </div>

                {/* Breakdown */}
                {dashboardData.breakdown && typeof dashboardData.breakdown === "object" && (
                  <div className="section">
                    <h3>Quality Breakdown</h3>
                    <div className="breakdown-grid">
                      {Object.entries(dashboardData.breakdown).map(([key, val]) => (
                        <div key={key} className="breakdown-item">
                          <span className="breakdown-label">
                            {key.replace(/_/g, " ")}
                          </span>
                          <div className="bar-bg">
                            <div
                              className="bar-fill"
                              style={{ width: `${val}%` }}
                            ></div>
                          </div>
                          <span className="breakdown-value">{val}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Risks */}
                {dashboardData.risks && Array.isArray(dashboardData.risks) && (
                  <div className="section">
                    <h3>Identified Risks</h3>
                    <ul className="risk-list">
                      {dashboardData.risks.map((risk, i) => (
                        <li key={i}>{risk}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <p className="subtitle">No dashboard data available</p>
            )}
          </div>

          {/* Deep Analysis - Rendered with specialized cards */}
          {deepData && (
            <>
              {deepData.readme_analysis && <ReadmeAnalysisCard data={deepData.readme_analysis} />}
              {deepData.file_stats && <FileStatsCard data={deepData.file_stats} />}
              {deepData.languages && <LanguagesCard data={deepData.languages} />}
              {deepData.ai_feedback && <AIFeedbackCard data={deepData.ai_feedback} />}
              {deepData.features && <FeatureChecklistCard data={deepData.features} />}
            </>
          )}

          {/* Code Metrics - Rendered with specialized cards */}
          {codeData && (
            <>
              {codeData.code_stats && <CodeStatsCard data={codeData.code_stats} />}
              {codeData.readme_analysis && <ReadmeAnalysisCard data={codeData.readme_analysis} />}
              {codeData.file_stats && <FileStatsCard data={codeData.file_stats} />}
              {codeData.languages && <LanguagesCard data={codeData.languages} />}
              {codeData.ai_feedback && <AIFeedbackCard data={codeData.ai_feedback} />}
              {codeData.features && <FeatureChecklistCard data={codeData.features} />}
            </>
          )}
        </>
      )}
    </div>
  );
}
