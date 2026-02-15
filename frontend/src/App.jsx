import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import LiveMap from "./pages/LiveMap";
import Incidents from "./pages/Incidents";
import Users from "./pages/Users";
import Login from "./pages/Login";

/* =========================
   PRIVATE ROUTE (Token Check)
========================= */
function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" />;
  }

  return children;
}

/* =========================
   ADMIN ROUTE (Role Check)
========================= */
function AdminRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" />;
  }

  try {
    const decoded = jwtDecode(token);

    if (decoded.role !== "admin") {
      return <Navigate to="/dashboard" />;
    }

    return children;
  } catch (err) {
    // invalid token
    localStorage.clear();
    return <Navigate to="/login" />;
  }
}

/* =========================
   APP
========================= */
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/*"
          element={
            <PrivateRoute>
              <div className="min-h-screen bg-slate-900 text-white">
                <Navbar />
                <div className="p-6">
                  <Routes>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/map" element={<LiveMap />} />
                    <Route path="/incidents" element={<Incidents />} />

                    {/* Admin Only Route */}
                    <Route
                      path="/users"
                      element={
                        <AdminRoute>
                          <Users />
                        </AdminRoute>
                      }
                    />

                    {/* Default Redirect */}
                    <Route path="*" element={<Navigate to="/dashboard" />} />
                  </Routes>
                </div>
              </div>
            </PrivateRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
