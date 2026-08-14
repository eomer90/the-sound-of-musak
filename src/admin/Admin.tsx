import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import AdminForm from "./AdminForm";

const SERVER = "http://localhost:3000";

function Admin() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/admin/login");
    }
  }, [navigate]);

  useEffect(() => {
    const verifyToken = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/admin/login");
        return;
      }

      try {
        const req = await fetch(`${SERVER}/auth/verify`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!req.ok) {
          localStorage.removeItem("token");
          navigate("/admin/login");
        }
      } catch (error) {
        console.log(error);
        localStorage.removeItem("token");
        navigate("/admin/login");
      }
    };

    verifyToken();
  }, [navigate]);

  return (
    <>
      <header className="bg-zinc-950 text-white">
        <div className="border-b border-zinc-800">
          <div className="mx-auto flex max-w-7xl items-center gap-8 px-6 py-4">
            <Link to="/" className="shrink-0">
              <h1 className="text-3xl font-black tracking-tight">
                The Sound of Musak
              </h1>
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 py-4">
          <p className="text-zinc-400">Admin Panel</p>
        </div>
      </header>
      <main>
        <AdminForm />
      </main>

      <footer className="mt-12 border-t border-zinc-800 bg-zinc-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="flex items-baseline">
            <h2 className="text-xl font-bold tracking-wide">
              The Sound Of Musak
            </h2>

            <p className="ml-4 text-sm text-zinc-400">
              The best place to shop for music records.
            </p>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-zinc-800 pt-6">
            <p className="text-sm text-zinc-500">
              © 2026 The Sound of Musak. All rights reserved.
            </p>

            <button
              onClick={logout}
              className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Admin;
