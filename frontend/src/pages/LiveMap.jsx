import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import api from "../services/api";
import L from "leaflet";

// Create colored icons
const createIcon = (color) =>
  new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-${color}.png`,
    shadowUrl:
      "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  });

const redIcon = createIcon("red");
const orangeIcon = createIcon("orange");
const greyIcon = createIcon("grey");

function LiveMap() {
  const [data, setData] = useState([]);

  const fetchData = () => {
    api.get("/accidents").then((res) => setData(res.data));
  };

  useEffect(() => {
    fetchData();

    const interval = setInterval(() => {
      fetchData();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const severeCount = data.filter(a => a.severity === "Severe").length;
  const mediumCount = data.filter(a => a.severity === "Medium").length;
  const minorCount = data.filter(a => a.severity === "Minor").length;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Live Accident Map</h2>

      {/* Stats Panel */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-800 p-4 rounded-lg border border-red-500">
          Severe Alerts: {severeCount}
        </div>
        <div className="bg-slate-800 p-4 rounded-lg border border-orange-500">
          Medium Alerts: {mediumCount}
        </div>
        <div className="bg-slate-800 p-4 rounded-lg border border-gray-500">
          Minor Alerts: {minorCount}
        </div>
      </div>

      {/* Map */}
      <div className="bg-slate-800 rounded-xl p-4">
        <MapContainer
          center={[10.0159, 76.3419]}
          zoom={8}
          style={{ height: "500px", borderRadius: "12px" }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {data.map((item) => {
            let icon = greyIcon;
            if (item.severity === "Severe") icon = redIcon;
            if (item.severity === "Medium") icon = orangeIcon;

            return (
              <Marker
                key={item.id}
                position={[item.latitude, item.longitude]}
                icon={icon}
              >
                <Popup>
                  <div>
                    <p className="font-bold">
                      {item.severity} Accident
                    </p>
                    <p>Status: {item.status}</p>
                    <p>ID: {item.id}</p>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
}

export default LiveMap;
