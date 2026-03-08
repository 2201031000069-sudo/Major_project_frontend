import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import RepoCard from "./RepoCard";

export default function RepoList({ user }) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Fetch repos whenever user changes
  useEffect(() => {
    if (!user) return;

    console.log("🔍 Fetching repos for user:", user);
    setLoading(true);
    setError("");
    setRepos([]); // Clear previous repos

    api
      .get(`/api/repos/${user}`)
      .then((res) => {
        console.log("✅ Raw API response:", res.data);
        console.log("Response type:", typeof res.data);
        console.log("Is array?", Array.isArray(res.data));

        // Extract repo array from multiple possible response shapes
        let repoArray = [];

        if (Array.isArray(res.data)) {
          // Case 1: Direct array response
          console.log("📦 Direct array response");
          repoArray = res.data;
        } else if (res.data && Array.isArray(res.data.repos)) {
          // Case 2: Wrapped in { repos: [...] }
          console.log("📦 Wrapped in 'repos' key");
          repoArray = res.data.repos;
        } else if (res.data && Array.isArray(res.data.items)) {
          // Case 3: Wrapped in { items: [...] }
          console.log("📦 Wrapped in 'items' key");
          repoArray = res.data.items;
        } else if (res.data && typeof res.data === "object") {
          // Case 4: Single object, wrap in array
          console.log("📦 Single object, wrapping in array");
          repoArray = [res.data];
        }

        console.log("📊 Extracted repo array length:", repoArray.length);
        console.log("📊 First repo:", repoArray[0]);

        setRepos(repoArray);
      })
      .catch((err) => {
        console.error("❌ API Error:", err);
        console.error("Error response:", err.response?.data);
        setError("Failed to load repositories. Check console for details.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [user]);

  if (!user) return null;

  return (
    <div className="card">
      <h2>Repositories</h2>
      <p className="subtitle">Click "Analyze" on any repo to see full details</p>

      {error && <p className="error">{error}</p>}

      {!loading && !error && repos.length === 0 && (
        <p className="subtitle">No repositories found for user "{user}".</p>
      )}

      {!loading && !error && repos.length > 0 && (
        <p className="subtitle" style={{ color: "#4ade80" }}>
          Found {repos.length} {repos.length === 1 ? "repository" : "repositories"}
        </p>
      )}

      <div className="repo-grid">
        {/* Loading skeletons */}
        {loading && (
          <>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={`skeleton-${n}`} className="repo-card-skeleton"></div>
            ))}
          </>
        )}

        {/* Actual repo cards */}
        {!loading &&
          repos.map((repo, idx) => (
            <RepoCard key={repo?.name || idx} repo={repo} owner={user} />
          ))}
      </div>
    </div>
  );
}