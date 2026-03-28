function formatTypeLabel(type) {
  return type
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

function AnalyticsModal({ isOpen, onClose, analytics }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="analyticsTitle"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="modal-header">
          <h2 id="analyticsTitle">Marker Analytics</h2>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
            x
          </button>
        </header>

        <div className="analytics-grid">
          <article className="analytics-item">
            <p>Total markers</p>
            <strong>{analytics.totalMarkers}</strong>
          </article>

          <article className="analytics-item">
            <p>User-added markers</p>
            <strong>{analytics.userAddedMarkers}</strong>
          </article>

          <article className="analytics-item">
            <p>Average latitude</p>
            <strong>{analytics.averageLatitude}</strong>
          </article>

          <article className="analytics-item">
            <p>Average longitude</p>
            <strong>{analytics.averageLongitude}</strong>
          </article>
        </div>

        <div className="analytics-breakdown">
          <p className="breakdown-title">By Type</p>
          {analytics.typeRows.length > 0 ? (
            <ul>
              {analytics.typeRows.map((row) => (
                <li key={row.type}>
                  <span>{formatTypeLabel(row.type)}</span>
                  <span>{row.count}</span>
                  <span>{row.percent}%</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="breakdown-empty">No markers available.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default AnalyticsModal;
