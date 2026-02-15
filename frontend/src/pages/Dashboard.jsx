import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle, Siren, Users } from "lucide-react";
import api from "../services/api";

function StatCard({ title, value, icon: Icon, border }) {
  return (
    <div className={`bg-slate-800 p-6 rounded-xl border ${border}`}>
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-400 text-sm">{title}</p>
          <h3 className="text-3xl font-bold mt-2">{value}</h3>
        </div>
        <Icon size={28} className="text-gray-300" />
      </div>
    </div>
  );
}

function Dashboard() {
  const [stats, setStats] = useState({
    active: 0,
    resolvedToday: 0,
    critical: 0,
    responders: 0,
  });

  const [recent, setRecent] = useState([]);

  useEffect(() => {
    api.get("/accidents").then((res) => {
      const data = res.data;

      const active = data.filter(a => a.status !== "Resolved").length;
      const resolvedToday = data.filter(a => a.status === "Resolved").length;
      const critical = data.filter(a => a.severity === "Severe").length;

      setStats({
        active,
        resolvedToday,
        critical,
        responders: 0, // later connect to users
      });

      setRecent(data.slice(0, 3));
    });
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Command Center</h2>

      <div className="grid grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Active Incidents"
          value={stats.active}
          icon={AlertTriangle}
          border="border-red-500"
        />
        <StatCard
          title="Resolved Today"
          value={stats.resolvedToday}
          icon={CheckCircle}
          border="border-green-500"
        />
        <StatCard
          title="Critical Alerts"
          value={stats.critical}
          icon={Siren}
          border="border-orange-500"
        />
        <StatCard
          title="Active Responders"
          value={stats.responders}
          icon={Users}
          border="border-blue-500"
        />
      </div>

      <div className="bg-slate-800 p-6 rounded-xl">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>

        <div className="space-y-4">
          {recent.map((item) => (
            <div key={item.id} className="bg-slate-700 p-4 rounded-lg">
              <p className="font-semibold">
                {item.severity} Accident
              </p>
              <p className="text-sm text-gray-400">
                Status: {item.status}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
