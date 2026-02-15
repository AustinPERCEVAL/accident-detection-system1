import { useEffect, useState } from "react";
import api from "../services/api";

function Users() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const fetchUsers = () => {
    api.get("/users").then(res => setUsers(res.data));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = (id) => {
    if (!window.confirm("Delete this user?")) return;

    api.delete(`/users/${id}`).then(() => {
      fetchUsers();
    });
  };

  const createResponder = async (e) => {
    e.preventDefault();

    await api.post("/register", {
      name,
      email,
      password,
      role: "responder"
    });

    setName("");
    setEmail("");
    setPassword("");
    fetchUsers();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">User Management</h2>

      {/* Create Responder Form */}
      <div className="bg-slate-800 p-6 rounded-xl mb-8">
        <h3 className="text-lg font-semibold mb-4">Add Responder</h3>

        <form onSubmit={createResponder} className="grid grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Name"
            className="p-3 rounded bg-slate-700"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            className="p-3 rounded bg-slate-700"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="p-3 rounded bg-slate-700"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="bg-purple-600 px-4 py-2 rounded hover:bg-purple-700 col-span-3"
          >
            Create Responder
          </button>
        </form>
      </div>

      {/* Users Table */}
      <div className="bg-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-700">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map(user => (
              <tr
                key={user.id}
                className="border-b border-slate-700 hover:bg-slate-700"
              >
                <td className="p-4">{user.id}</td>
                <td className="p-4">{user.name}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4">{user.role}</td>
                <td className="p-4">
                  {user.role !== "admin" && (
                    <button
                      onClick={() => deleteUser(user.id)}
                      className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
                    >
                      Delete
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

export default Users;
