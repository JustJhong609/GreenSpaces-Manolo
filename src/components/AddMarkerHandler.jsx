import { useMapEvents } from "react-leaflet";

function AddMarkerHandler({ onMapClick }) {
  useMapEvents({
    click(event) {
      onMapClick({
        latitude: Number(event.latlng.lat.toFixed(6)),
        longitude: Number(event.latlng.lng.toFixed(6)),
      });
    },
  });

  return null;
}

export default AddMarkerHandler;
