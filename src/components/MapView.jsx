import { MapContainer, TileLayer, ZoomControl } from "react-leaflet";
import MarkerLayer from "./MarkerLayer";
import AddMarkerHandler from "./AddMarkerHandler";
import ControlPanel from "./ControlPanel";
import AnalyticsModal from "./AnalyticsModal";

const MANOLO_CENTER = [8.3692, 124.8651];

function MapView({
  markers,
  selectedType,
  availableTypes,
  markerStats,
  onFilterChange,
  isAddMode,
  onToggleAddMode,
  lastClickCoords,
  pendingCoords,
  markerDraft,
  onDraftChange,
  onSaveMarker,
  onCancelAdd,
  onMapClick,
  autoOpenMarkerId,
  focusedMarkerId,
  onFocusMarker,
  onEditMarker,
  onDeleteMarker,
  isAnalyticsOpen,
  onOpenAnalytics,
  onCloseAnalytics,
  analytics,
}) {
  const visibleMarkers =
    selectedType === "all"
      ? markers
      : markers.filter((marker) => marker.type === selectedType);

  return (
    <div className="map-wrapper">
      <div className="control-overlay">
        <ControlPanel
          availableTypes={availableTypes}
          selectedType={selectedType}
          markerStats={markerStats}
          onFilterChange={onFilterChange}
          isAddMode={isAddMode}
          lastClickCoords={lastClickCoords}
          pendingCoords={pendingCoords}
          markerDraft={markerDraft}
          onDraftChange={onDraftChange}
          onSaveMarker={onSaveMarker}
          onCancelAdd={onCancelAdd}
          onOpenAnalytics={onOpenAnalytics}
        />
      </div>

      <MapContainer
        center={MANOLO_CENTER}
        zoom={14}
        scrollWheelZoom
        zoomControl={false}
        className={isAddMode ? "map-canvas add-mode" : "map-canvas"}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ZoomControl position="topright" />

        <MarkerLayer
          markers={visibleMarkers}
          autoOpenMarkerId={autoOpenMarkerId}
          focusedMarkerId={focusedMarkerId}
          onFocusMarker={onFocusMarker}
          onEditMarker={onEditMarker}
          onDeleteMarker={onDeleteMarker}
        />
        <AddMarkerHandler onMapClick={onMapClick} />
      </MapContainer>

      <button
        type="button"
        className={isAddMode ? "fab-button active" : "fab-button"}
        onClick={onToggleAddMode}
      >
        {isAddMode ? "Add Mode ON" : "Add Marker"}
      </button>

      <AnalyticsModal
        isOpen={isAnalyticsOpen}
        onClose={onCloseAnalytics}
        analytics={analytics}
      />
    </div>
  );
}

export default MapView;
