import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import AdminForm from "./AdminForm";
import AdminEdit from "./AdminEdit";

const SERVER = "http://localhost:3000";

function Admin() {
  const [switchPanel, setSwitchPanel] = useState<boolean>(true);
  const [albumSelectedEdit, setAlbumSelectedEdit] = useState<string>("");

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

      <main className="min-h-screen bg-zinc-100 px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex gap-2 rounded-lg border border-zinc-200 bg-white p-2 shadow-sm">
            <button
              onClick={() => setSwitchPanel(true)}
              className={`rounded-md px-5 py-2.5 text-sm font-semibold transition ${
                switchPanel
                  ? "bg-zinc-950 text-white"
                  : "text-zinc-600 hover:bg-zinc-100"
              }`}
            >
              Upload New Record
            </button>

            <button
              onClick={() => setSwitchPanel(false)}
              className={`rounded-md px-5 py-2.5 text-sm font-semibold transition ${
                !switchPanel
                  ? "bg-zinc-950 text-white"
                  : "text-zinc-600 hover:bg-zinc-100"
              }`}
            >
              Edit Records
            </button>
          </div>

          {switchPanel ? (
            <AdminForm albumSelectedEdit={albumSelectedEdit} />
          ) : (
            <AdminEdit
              setAlbumSelectedEdit={setAlbumSelectedEdit}
              setSwitchPanel={setSwitchPanel}
            />
          )}
        </div>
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
