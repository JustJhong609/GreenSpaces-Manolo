import FilterControl from "./FilterControl";

function CoordinateDisplay({ title, coords }) {
  return (
    <div className="coords-card">
      <p className="coords-title">{title}</p>
      {coords ? (
        <p className="coords-value">
          {coords.latitude.toFixed(6)}, {coords.longitude.toFixed(6)}
        </p>
      ) : (
        <p className="coords-empty">No point selected yet</p>
      )}
    </div>
  );
}

function ControlPanel({
  availableTypes,
  selectedType,
  markerStats,
  onFilterChange,
  isAddMode,
  lastClickCoords,
  pendingCoords,
  markerDraft,
  onDraftChange,
  onSaveMarker,
  onCancelAdd,
  onOpenAnalytics,
}) {
  return (
    <section className="control-panel">
      <header className="panel-header">
        <p className="panel-badge">Manolo Fortich GIS</p>
        <h1 className="app-title">GreenSpaces Manolo</h1>
        <p className="app-subtitle">Urban green space inventory and quick mapping tool</p>
      </header>

      <FilterControl
        types={availableTypes}
        selectedType={selectedType}
        markerStats={markerStats}
        onChange={onFilterChange}
      />

      <div className="legend-block">
        <p className="legend-title">Legend</p>
        <ul className="legend-list">
          <li>
            <span className="legend-dot park" /> Park
          </li>
          <li>
            <span className="legend-dot trees" /> Trees
          </li>
          <li>
            <span className="legend-dot garden" /> Garden
          </li>
          <li>
            <span className="legend-dot vacant-lot" /> Vacant Lot
          </li>
        </ul>
      </div>

      <CoordinateDisplay title="Last map click" coords={lastClickCoords} />

      {isAddMode && (
        <div className="add-card">
          <p className="add-title">Add Marker Mode</p>
          <CoordinateDisplay title="Placement point" coords={pendingCoords} />

          <label className="form-label" htmlFor="nameInput">
            Name
          </label>
          <input
            id="nameInput"
            className="form-input"
            value={markerDraft.name}
            onChange={(event) => onDraftChange("name", event.target.value)}
            placeholder="Example: Riverside Pocket Park"
          />

          <label className="form-label" htmlFor="typeInput">
            Type
          </label>
          <select
            id="typeInput"
            className="form-input"
            value={markerDraft.type}
            onChange={(event) => onDraftChange("type", event.target.value)}
          >
            <option value="park">Park</option>
            <option value="trees">Trees</option>
            <option value="garden">Garden</option>
            <option value="vacant lot">Vacant Lot</option>
          </select>

          <label className="form-label" htmlFor="descriptionInput">
            Description
          </label>
          <textarea
            id="descriptionInput"
            className="form-input form-textarea"
            value={markerDraft.description}
            onChange={(event) => onDraftChange("description", event.target.value)}
            placeholder="Short site description"
          />

          <div className="add-actions">
            <button type="button" className="button-secondary" onClick={onCancelAdd}>
              Clear point
            </button>
            <button
              type="button"
              className="button-primary"
              onClick={onSaveMarker}
              disabled={!pendingCoords || !markerDraft.name.trim()}
            >
              Save Marker
            </button>
          </div>
        </div>
      )}

      <p className="panel-tip">
        {isAddMode
          ? "Click the map to choose a location, then complete the form."
          : "Enable Add Marker Mode using the map button to avoid accidental placement."}
      </p>

      <button type="button" className="panel-action-button" onClick={onOpenAnalytics}>
        View Marker Analytics
      </button>
    </section>
  );
}

export default ControlPanel;
