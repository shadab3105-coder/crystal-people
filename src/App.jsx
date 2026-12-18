import { useState } from "react";
import { allUsers } from "./users.js";
import Manager from "./Manager.jsx";
import Employee from "./Employee.jsx";

const input = "w-full rounded-lg border border-gray-300 px-3 py-2.5 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500";
const btn = "rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white hover:bg-blue-700 disabled:opacity-60";

export default function App() {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const[showPassword, setShowPassword] = useState(false);

  function login(e) {
    e.preventDefault();
    const found = allUsers.find((u) => u.username === username.trim().toLowerCase() && u.password === password);
    if (found) { setUser(found); setError(""); }
    else setError("Wrong username or password");
  }

    if (!user) {
    return (
      <div className="flex min-h-screen">
        <div className="hidden w-1/2 flex-col justify-center bg-gradient-to-br from-blue-700 to-blue-500 p-12 text-white md:flex">
          <h1 className="text-4xl font-bold">Crystal People</h1>
          <p className="mt-3 max-w-sm text-blue-100">
            Monthly performance check-ins, clear feedback and AI-assisted reviews for your team.
          </p>
        </div>

        <div className="flex w-full items-center justify-center bg-blue-50 p-6 md:w-1/2">
          <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-blue-700">Welcome back</h2>
            <p className="mb-6 text-sm text-gray-500">Sign in to continue</p>

            <form onSubmit={login}>
              <label className="text-sm text-gray-700">Email</label>
              <input className={input} type="email" placeholder="you@crystalpeople.com"
                value={username} onChange={(e) => setUsername(e.target.value)} />
              <label className="text-sm text-gray-700">Password</label>
              <div className="relative mb-4">
  <input
    className={input.replace("mb-4", "") + " pr-11"}
    type={showPassword ? "text" : "password"}
    placeholder="••••••••"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />
  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    aria-label={showPassword ? "Hide password" : "Show password"}
    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600"
  >
    {showPassword ? (
      /* eye-off icon */
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.1A9.8 9.8 0 0112 5c5 0 9 4 10 7a11 11 0 01-3.2 4.4M6.6 6.6C4.5 8 3 10 2 12c1 3 5 7 10 7 1.6 0 3-.4 4.3-1" />
      </svg>
    ) : (
      /* eye icon */
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    )}
  </button>
</div>
              <button className={btn + " w-full"} type="submit">Sign in</button>
            </form>
            {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

            <div className="mt-6 rounded-lg bg-blue-50 p-3 text-xs text-gray-600">
              <p><b>Manager:</b> admin@crystalpeople.com / Admin123</p>
              <p><b>Employee:</b> aarav@crystalpeople.com / Employee123</p>
            </div>
          </div>
        </div>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-blue-50">
      <header className="bg-blue-600 text-white shadow">
        <div className="mx-auto flex max-w-3xl items-center justify-between p-4">
          <h2 className="text-xl font-bold">Crystal People</h2>
          <div className="flex items-center gap-3">
            <span className="text-sm text-blue-100">{user.name} ({user.role})</span>
            <button className="rounded-lg bg-white/20 px-3 py-1.5 text-sm hover:bg-white/30" onClick={() => setUser(null)}>
              Logout
            </button>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-3xl p-4">
        {user.role === "manager" ? <Manager /> : <Employee user={user} />}
      </div>
    </div>
  )};
