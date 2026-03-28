import { useEffect, useMemo, useRef } from "react";
import { Circle, Marker, Popup } from "react-leaflet";
import L from "leaflet";

const markerClassByType = {
  park: "marker-park",
  trees: "marker-trees",
  garden: "marker-garden",
  "vacant lot": "marker-vacant-lot",
};

function getMarkerIcon(type) {
  const markerClass = markerClassByType[type] || "marker-default";

  return L.divIcon({
    className: "marker-icon-wrapper",
    html: `<span class="marker-dot ${markerClass}"></span>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
    popupAnchor: [0, -10],
  });
}

function MarkerItem({
  marker,
  autoOpenMarkerId,
  focusedMarkerId,
  onFocusMarker,
  onEditMarker,
  onDeleteMarker,
}) {
  const markerRef = useRef(null);
  const markerIcon = useMemo(() => getMarkerIcon(marker.type), [marker.type]);

  useEffect(() => {
    if (marker.id === autoOpenMarkerId && markerRef.current) {
      markerRef.current.openPopup();
    }
  }, [autoOpenMarkerId, marker.id]);

  return (
    <>
      <Marker
        ref={markerRef}
        key={marker.id}
        position={[marker.latitude, marker.longitude]}
        icon={markerIcon}
        eventHandlers={{
          click: () => onFocusMarker(marker.id),
        }}
      >
        <Popup className="custom-popup">
          <div className="popup-body">
            <p className="popup-type">{marker.type}</p>
            <h3>{marker.name}</h3>
            <p>{marker.description}</p>
            <p className="popup-coords">
              {marker.latitude.toFixed(6)}, {marker.longitude.toFixed(6)}
            </p>
            <div className="popup-actions">
              <button
                type="button"
                className="popup-action edit"
                onClick={() => onEditMarker(marker)}
              >
                Edit
              </button>
              <button
                type="button"
                className="popup-action delete"
                onClick={() => onDeleteMarker(marker)}
              >
                Delete
              </button>
            </div>
          </div>
        </Popup>
      </Marker>

      {focusedMarkerId === marker.id && (
        <Circle
          center={[marker.latitude, marker.longitude]}
          radius={90}
          pathOptions={{
            color: "#1b6b41",
            weight: 1,
            fillColor: "#58a871",
            fillOpacity: 0.16,
          }}
        />
      )}
    </>
  );
}

function MarkerLayer({
  markers,
  autoOpenMarkerId,
  focusedMarkerId,
  onFocusMarker,
  onEditMarker,
  onDeleteMarker,
}) {
  return (
    <>
      {markers.map((marker) => (
        <MarkerItem
          key={marker.id}
          marker={marker}
          autoOpenMarkerId={autoOpenMarkerId}
          focusedMarkerId={focusedMarkerId}
          onFocusMarker={onFocusMarker}
          onEditMarker={onEditMarker}
          onDeleteMarker={onDeleteMarker}
        />
      ))}
    </>
  );
}

export default MarkerLayer;
