import { useEffect, useMemo, useState } from "react";
import MapView from "./components/MapView";
import { mockGreenSpaces } from "./data/greenSpaces";

const STORAGE_KEY = "greenspaces-markers-v1";
const TYPE_OPTIONS = ["all", "park", "trees", "garden", "vacant lot"];

const defaultDraft = {
  name: "",
  type: "park",
  description: "",
};

function App() {
  const [markers, setMarkers] = useState([]);
  const [selectedType, setSelectedType] = useState("all");
  const [isAddMode, setIsAddMode] = useState(false);
  const [lastClickCoords, setLastClickCoords] = useState(null);
  const [pendingCoords, setPendingCoords] = useState(null);
  const [markerDraft, setMarkerDraft] = useState(defaultDraft);
  const [autoOpenMarkerId, setAutoOpenMarkerId] = useState(null);
  const [focusedMarkerId, setFocusedMarkerId] = useState(null);

  useEffect(() => {
    const storedMarkers = localStorage.getItem(STORAGE_KEY);

    if (!storedMarkers) {
      setMarkers(mockGreenSpaces);
      return;
    }

    try {
      const parsedMarkers = JSON.parse(storedMarkers);
      if (Array.isArray(parsedMarkers) && parsedMarkers.length > 0) {
        setMarkers(parsedMarkers);
      } else {
        setMarkers(mockGreenSpaces);
      }
    } catch {
      setMarkers(mockGreenSpaces);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(markers));
  }, [markers]);

  const markerStats = useMemo(() => {
    return markers.reduce(
      (accumulator, marker) => {
        const typeKey = marker.type?.toLowerCase() || "other";
        accumulator[typeKey] = (accumulator[typeKey] || 0) + 1;
        return accumulator;
      },
      { all: markers.length }
    );
  }, [markers]);

  const availableTypes = useMemo(() => {
    const observed = [...new Set(markers.map((marker) => marker.type?.toLowerCase()))].filter(Boolean);
    return [...new Set([...TYPE_OPTIONS, ...observed])];
  }, [markers]);

  const handleMapClick = (coordinates) => {
    setLastClickCoords(coordinates);
    if (!isAddMode) {
      return;
    }

    setPendingCoords(coordinates);
  };

  const handleToggleAddMode = () => {
    setIsAddMode((current) => {
      const nextValue = !current;
      if (!nextValue) {
        setPendingCoords(null);
        setMarkerDraft(defaultDraft);
      }
      return nextValue;
    });
  };

  const handleDraftChange = (field, value) => {
    setMarkerDraft((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSaveMarker = () => {
    if (!pendingCoords || !markerDraft.name.trim()) {
      return;
    }

    const newMarker = {
      id: Date.now(),
      name: markerDraft.name.trim(),
      type: markerDraft.type.trim().toLowerCase(),
      description: markerDraft.description.trim() || "No description provided.",
      latitude: pendingCoords.latitude,
      longitude: pendingCoords.longitude,
    };

    setMarkers((current) => [...current, newMarker]);
    setAutoOpenMarkerId(newMarker.id);
    setFocusedMarkerId(newMarker.id);
    setPendingCoords(null);
    setMarkerDraft(defaultDraft);
    setIsAddMode(false);
  };

  const handleCancelAdd = () => {
    setPendingCoords(null);
    setMarkerDraft(defaultDraft);
  };

  return (
    <main className="app-shell">
      <MapView
        markers={markers}
        selectedType={selectedType}
        availableTypes={availableTypes}
        markerStats={markerStats}
        onFilterChange={setSelectedType}
        isAddMode={isAddMode}
        onToggleAddMode={handleToggleAddMode}
        lastClickCoords={lastClickCoords}
        pendingCoords={pendingCoords}
        markerDraft={markerDraft}
        onDraftChange={handleDraftChange}
        onSaveMarker={handleSaveMarker}
        onCancelAdd={handleCancelAdd}
        onMapClick={handleMapClick}
        autoOpenMarkerId={autoOpenMarkerId}
        focusedMarkerId={focusedMarkerId}
        onFocusMarker={setFocusedMarkerId}
      />
    </main>
  );
}

export default App;
