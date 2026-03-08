import { useEffect, useState } from "react";
import api from "../api/api";

export default function CodeMetrics({ owner, repo }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch code metrics when owner or repo changes
  useEffect(() => {
    if (!owner || !repo) return;

    setLoading(true);
    setError("");
    setData(null);

    api
      .get(`/api/repo-code/${owner}/${repo}`)
      .then((res) => {
        if (res.data) setData(res.data);
      })
      .catch(() => setError("Failed to load code metrics"))
      .finally(() => setLoading(false));
  }, [owner, repo]);

  if (!owner || !repo) return null;

  return (
    <div className="card">
      <h2>Code Metrics</h2>

      {loading && <p className="loading">Loading code metrics...</p>}
      {error && <p className="error">{error}</p>}

      {data && (
        <div className="analysis-sections">
          {typeof data === "object" && !Array.isArray(data) ? (
            Object.entries(data).map(([key, value]) => (
              <div key={key} className="analysis-block">
                <h3 className="analysis-title">{key.replace(/_/g, " ")}</h3>

                {/* String */}
                {typeof value === "string" && <p>{value}</p>}

                {/* Number */}
                {typeof value === "number" && (
                  <p className="metric-value">{value}</p>
                )}

                {/* Array */}
                {Array.isArray(value) && (
                  <ul className="analysis-list">
                    {value.map((item, i) => (
                      <li key={i}>
                        {typeof item === "string" ? item : JSON.stringify(item)}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Nested object */}
                {typeof value === "object" && !Array.isArray(value) && value !== null && (
                  <div className="nested-grid">
                    {Object.entries(value).map(([k, v]) => (
                      <div key={k} className="nested-item">
                        <span className="nested-label">{k.replace(/_/g, " ")}</span>
                        <span className="nested-value">
                          {typeof v === "object" ? JSON.stringify(v) : String(v)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          ) : (
            <p>{JSON.stringify(data)}</p>
          )}
        </div>
      )}
    </div>
  );
}