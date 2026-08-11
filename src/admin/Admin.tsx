import { Link } from "react-router-dom";
import AdminForm from "./AdminForm";

function Admin() {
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
    </>
  );
}

export default Admin;
