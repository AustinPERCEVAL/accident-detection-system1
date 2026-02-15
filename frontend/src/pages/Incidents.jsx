import { useEffect, useState } from "react";
import api from "../services/api";

function StatusBadge({ status }) {
  const colors = {
    Pending: "bg-yellow-500",
    Dispatched: "bg-blue-500",
    Resolved: "bg-green-500",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-sm text-white ${colors[status]}`}>
      {status}
    </span>
  );
}

function SeverityBadge({ severity }) {
  const colors = {
    Severe: "bg-red-600",
    Medium: "bg-orange-500",
    Minor: "bg-gray-500",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-sm text-white ${colors[severity]}`}>
      {severity}
    </span>
  );
}

function Incidents() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    api.get("/accidents").then(res => setData(res.data));
  };

  const updateStatus = (id, newStatus) => {
    api.put(`/accidents/${id}`, { status: newStatus })
      .then(() => fetchData());
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Incident Management</h2>

      <div className="bg-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-700">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Severity</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr
                key={item.id}
                className="border-b border-slate-700 hover:bg-slate-700"
              >
                <td className="p-4">{item.id}</td>
                <td className="p-4">
                  <SeverityBadge severity={item.severity} />
                </td>
                <td className="p-4">
                  <StatusBadge status={item.status} />
                </td>
                <td className="p-4 flex gap-2">
                  {item.status === "Pending" && (
                    <button
                      onClick={() => updateStatus(item.id, "Dispatched")}
                      className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
                    >
                      Dispatch
                    </button>
                  )}

                  {item.status !== "Resolved" && (
                    <button
                      onClick={() => updateStatus(item.id, "Resolved")}
                      className="bg-green-600 px-3 py-1 rounded hover:bg-green-700"
                    >
                      Resolve
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Incidents;
