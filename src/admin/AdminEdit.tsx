import { useState, useEffect } from "react";
import type { AlbumWithImages } from "../types/AlbumWithImages";

const SERVER = "http://localhost:3000";
const ROUTE = "/albums";

interface Props {
  setAlbumSelectedEdit: React.Dispatch<React.SetStateAction<string>>;
  setSwitchPanel: React.Dispatch<React.SetStateAction<boolean>>;
}

function AdminEdit({ setAlbumSelectedEdit, setSwitchPanel }: Props) {
  const [col, setCol] = useState<AlbumWithImages[]>([]);
  const [page, setPage] = useState<number>(1);

  const getAlbums = async () => {
    try {
      const req = await fetch(SERVER + ROUTE);
      const result = await req.json();

      setCol(result.collection);
    } catch (error) {
      console.log(error);
    }
  };

  const editAlbum = (id: string) => {
    setAlbumSelectedEdit(id);
    setSwitchPanel(true);
  };

  const deleteAlbum = async (id: string) => {
    try {
      const req = await fetch(`${SERVER}${ROUTE}/${id}`, {
        method: "DELETE",
      });
      const result = await req.json();
      console.log(result);
    } catch (error) {
      console.log(error);
    }
  };

  const albumsXPage = 8;

  const indexLast = page * albumsXPage;
  const indexFirst = indexLast - albumsXPage;

  const albumsInPage = col.slice(indexFirst, indexLast);

  const totalPages = Math.ceil(col.length / albumsXPage);

  useEffect(() => {
    getAlbums();
  }, []);

  return (
    <main className="min-h-screen bg-zinc-100 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-zinc-950">Manage Albums</h1>

          <p className="mt-2 text-sm text-zinc-500">
            Edit or delete albums from your collection.
          </p>
        </div>

        <div className="space-y-3">
          {albumsInPage.map((a) => (
            <article
              key={a._id}
              className="flex items-center gap-5 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md"
            >
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-zinc-100">
                <img
                  src={a.frontImage}
                  alt={`${a.name} album cover`}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="truncate text-lg font-bold text-zinc-950">
                  {a.name}
                </h2>

                <p className="mt-1 text-sm text-zinc-500">{a.artist}</p>

                <div className="mt-2 flex gap-4 text-sm">
                  <span className="font-semibold text-zinc-900">
                    ${a.price.toLocaleString()} MXN
                  </span>

                  <span className="text-zinc-500">{a.genre}</span>

                  <span className="text-zinc-500">{a.condition}</span>
                </div>
              </div>

              <div className="flex shrink-0 gap-2">
                <button
                  className="rounded-md bg-zinc-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800"
                  onClick={() => editAlbum(a._id)}
                >
                  Edit
                </button>

                <button
                  className="rounded-md border border-red-200 px-5 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  onClick={() => deleteAlbum(a._id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="rounded-md border border-zinc-300 bg-white px-5 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Previous
          </button>

          <span className="flex h-9 min-w-9 items-center justify-center rounded-md bg-zinc-950 px-3 text-sm font-semibold text-white">
            {page}
          </span>

          <button
            onClick={() => setPage(page + 1)}
            disabled={page === totalPages || totalPages === 0}
            className="rounded-md border border-zinc-300 bg-white px-5 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next →
          </button>
        </div>
      </div>
    </main>
  );
}

export default AdminEdit;
