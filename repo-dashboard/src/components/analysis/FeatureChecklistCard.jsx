export default function FeatureChecklistCard({ data }) {
  if (!data || typeof data !== "object") return null;

  const features = Object.entries(data).map(([key, value]) => ({
    key,
    label: key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    enabled: Boolean(value),
  }));

  if (features.length === 0) return null;

  return (
    <div className="card">
      <h2>✨ Features</h2>

      <div className="feature-checklist">
        {features.map((feature) => (
          <div
            key={feature.key}
            className={`feature-item ${feature.enabled ? "feature-enabled" : "feature-disabled"}`}
          >
            <span className="feature-icon">
              {feature.enabled ? "✅" : "❌"}
            </span>
            <span className="feature-label">{feature.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
