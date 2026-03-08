import { useState } from "react";

export default function SearchUser({ setUser }) {
  // Local state for the text input
  const [name, setName] = useState("");

  // When user clicks "Load Repositories"
  const handleSubmit = () => {
    if (name.trim()) {
      setUser(name.trim());
    }
  };

  // Allow pressing Enter to submit
  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="card search-card">
      <h2>Search GitHub User</h2>
      <p className="subtitle">Enter a GitHub username to analyze their repositories</p>

      <div className="search-row">
        <input
          className="search-input"
          placeholder="e.g. torvalds"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <button className="btn" onClick={handleSubmit}>
          Load Repositories
        </button>
      </div>
    </div>
  );
}