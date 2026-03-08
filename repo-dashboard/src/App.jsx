import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SearchUser from "./components/SearchUser";
import RepoList from "./components/RepoList";
import AnalysisPage from "./pages/AnalysisPage";

// Error Boundary to prevent blank screen crashes
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="card">
          <h2>Something went wrong</h2>
          <p className="error">{this.state.error?.message || "Unknown error"}</p>
          <button className="btn" onClick={() => this.setState({ hasError: false, error: null })}>
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Home page component
function HomePage() {
  const [user, setUser] = useState("");

  return (
    <div className="container">
      <header className="app-header">
        <h1>🔍 AI Repo Evaluator</h1>
        <p className="subtitle">Analyze any GitHub user's repositories with AI</p>
      </header>

      {/* Step 1 — Enter username */}
      <SearchUser setUser={setUser} />

      {/* Step 2 — Show repo list */}
      {user && (
        <ErrorBoundary>
          <RepoList user={user} />
        </ErrorBoundary>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/analyze/:owner/:repo" element={<AnalysisPage />} />
      </Routes>
    </BrowserRouter>
  );
}