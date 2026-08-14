import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const SERVER = "http://localhost:3000";

function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const login = async () => {
    try {
      setError("");

      const req = await fetch(`${SERVER}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });

      if (!req.ok) {
        setError("Incorrect password");
        return;
      }

      const result = await req.json();

      localStorage.setItem("token", result.token);

      navigate("/admin");
      navigate("/admin");
    } catch (error) {
      console.log(error);
      setError("Error connecting to server");
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      navigate("/admin");
    }
  }, [navigate]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-100 px-6">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-black text-zinc-950">Staff Login</h1>

        <p className="mt-2 text-sm text-zinc-500">
          Enter your password to access the administration panel.
        </p>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="mt-6 w-full rounded-md border border-zinc-300 px-4 py-3 outline-none focus:border-zinc-950"
        />

        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

        <button
          onClick={login}
          className="mt-5 w-full rounded-md bg-zinc-950 px-4 py-3 font-semibold text-white transition hover:bg-zinc-800"
        >
          Login
        </button>

        <button
          onClick={() => navigate("/")}
          className="mt-3 w-full rounded-md border border-zinc-300 px-4 py-3 font-semibold text-zinc-700 transition hover:bg-zinc-100"
        >
          ← Back to Home
        </button>
      </div>
    </main>
  );
}

export default AdminLogin;
