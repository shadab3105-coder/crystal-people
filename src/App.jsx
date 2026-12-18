import { useState } from "react";
import { allUsers } from "./users.js";
import Manager from "./Manager.jsx";
import Employee from "./Employee.jsx";

const input = "w-full rounded-lg border border-gray-300 p-2.5 mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-400";
const btn = "rounded-lg bg-indigo-600 px-4 py-2.5 text-white hover:bg-indigo-700 disabled:opacity-60";

export default function App() {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function login(e) {
    e.preventDefault();
    const found = allUsers.find((u) => u.username === username.trim().toLowerCase() && u.password === password);
    if (found) { setUser(found); setError(""); }
    else setError("Wrong username or password");
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow">
          <h1 className="text-2xl font-bold">Crystal People</h1>
          <p className="mb-4 text-gray-500">Monthly performance check-ins</p>
          <form onSubmit={login}>
            <input className={input} placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
            <input className={input} placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button className={btn + " w-full"} type="submit">Login</button>
          </form>
          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
          <p className="mt-4 text-xs text-gray-500">
            Demo: manager / admin123 | aarav / pass123 (any employee name works)
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="mx-auto max-w-3xl p-4">
        <header className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Crystal People</h2>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">{user.name} ({user.role})</span>
            <button className="rounded-lg bg-indigo-50 px-3 py-1.5 text-sm text-indigo-600 hover:bg-indigo-100" onClick={() => setUser(null)}>
              Logout
            </button>
          </div>
        </header>
        {user.role === "manager" ? <Manager /> : <Employee user={user} />}
      </div>
    </div>
  );
}
