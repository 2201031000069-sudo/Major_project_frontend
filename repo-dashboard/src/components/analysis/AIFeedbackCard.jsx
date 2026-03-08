export default function AIFeedbackCard({ data }) {
  if (!data) return null;

  // Handle both string and object formats
  const feedbackText = typeof data === "string" ? data : data.feedback || data.message || "";

  if (!feedbackText) return null;

  return (
    <div className="card">
      <h2>🤖 AI Suggestions</h2>

      <div className="ai-feedback-box">
        <div className="ai-feedback-content">
          {feedbackText.split("\n").map((line, idx) => (
            line.trim() ? <p key={idx}>{line}</p> : <br key={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
