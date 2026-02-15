import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Map, FileText, Users } from "lucide-react";
import { jwtDecode } from "jwt-decode";

function NavItem({ to, icon: Icon, label }) {
  const location = useLocation();
  const active = location.pathname === to;

  return (
    <Link
      to={to}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
        active
          ? "bg-slate-700 text-white"
          : "text-gray-400 hover:text-white"
      }`}
    >
      <Icon size={18} />
      {label}
    </Link>
  );
}

function Navbar() {
  const token = localStorage.getItem("token");

  let role = null;
  let username = "User";

  if (token) {
    try {
      const decoded = jwtDecode(token);
      role = decoded.role;
      username = decoded.role === "admin" ? "Admin" : "Responder";
    } catch {
      localStorage.clear();
    }
  }

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex justify-between items-center">
      
      {/* Left Logo */}
      <div className="flex items-center gap-4">
        <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-2 rounded-xl">
          ⚠️
        </div>
        <div>
          <h1 className="font-bold text-lg">ADAS</h1>
          <p className="text-xs text-gray-400">
            Accident Detection System
          </p>
        </div>
      </div>

      {/* Center Navigation */}
      <div className="flex gap-4">
        <NavItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
        <NavItem to="/map" icon={Map} label="Live Map" />
        <NavItem to="/incidents" icon={FileText} label="Incidents" />

        {/* Admin Only */}
        {role === "admin" && (
          <NavItem to="/users" icon={Users} label="Users" />
        )}
      </div>

      {/* Right User Section */}
      <div className="flex items-center gap-4">
        <div className="text-sm">
          <p className="font-semibold">{username}</p>
          <p className="text-xs text-gray-400">{role}</p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
