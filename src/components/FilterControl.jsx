function formatTypeLabel(type) {
  if (type === "all") {
    return "All";
  }

  return type
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

function FilterControl({ types, selectedType, markerStats, onChange }) {
  return (
    <div className="filter-card" role="group" aria-label="Filter markers by type">
      <p className="filter-label">Filter by type</p>
      <div className="chip-row">
        {types.map((type) => (
          <button
            key={type}
            type="button"
            className={selectedType === type ? "filter-chip active" : "filter-chip"}
            onClick={() => onChange(type)}
          >
            <span>{formatTypeLabel(type)}</span>
            <span className="chip-count">{markerStats[type] || 0}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterControl;
