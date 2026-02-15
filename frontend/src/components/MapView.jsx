import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import api from "../services/api";

function MapView() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/accidents").then(res => setData(res.data));
  }, []);

  return (
    <MapContainer center={[10,76]} zoom={7} style={{height:"500px"}}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
      {data.map(acc => (
        <Marker key={acc.id} position={[acc.latitude, acc.longitude]}>
          <Popup>
            Severity: {acc.severity}<br/>
            Status: {acc.status}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default MapView;
