import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Cards from "./Cards";
import Bar from "./Bar";
import type { AlbumWithImages } from "../types/AlbumWithImages";

const SERVER = "http://localhost:3000";
const ROUTE = "/albums";

interface CartProps {
  itemsInCart: number;
}

function Home({ itemsInCart }: CartProps) {
  const [albums, setAlbums] = useState<AlbumWithImages[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [bar, setBar] = useState<string>("");
  const [releaseType, setReleaseType] = useState<string>("");

  const getAlbums = async () => {
    try {
      const req = await fetch(SERVER + ROUTE);
      const result = await req.json();
      if (!req.ok) {
        throw new Error(result.message);
      }
      setAlbums(result.collection);
      console.log(result);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAlbums();
  }, []);

  const filteredAlbums = albums.filter(
    (a) =>
      a.name.toLowerCase().includes(bar.toLowerCase()) ||
      a.artist.toLowerCase().includes(bar.toLowerCase()) ||
      a.genre.toLowerCase().includes(bar.toLowerCase()) ||
      a.condition.toLowerCase().includes(bar.toLowerCase()),
  );

  return (
    <>
      <header className="bg-zinc-950 text-white">
        <div className="border-b border-zinc-800">
          <div className="mx-auto flex max-w-7xl items-center gap-8 px-6 py-4">
            <Link to="/" className="shrink-0">
              <h1 className="text-3xl font-black tracking-tight">
                The Sound Of Musak | Record Store
              </h1>
            </Link>

            <div className="w-full max-w-2xl">
              <Bar bar={bar} setBar={setBar} />
            </div>

            <Link
              to="/Cart"
              className="relative shrink-0 text-2xl transition hover:text-zinc-400"
            >
              🛒
              <span className="absolute -right-3 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold leading-none text-white">
                {itemsInCart}
              </span>
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 py-4">
          <p className="text-zinc-400">
            The best place to buy new and used CDs, specializing mainly in rock
            and metal, with a selection of jazz, classical, and other genres.
          </p>
        </div>
      </header>

      <main className="min-h-screen bg-zinc-100">
        <div className="mx-auto max-w-7xl px-6 pt-10">
          <h2 className="text-3xl font-black tracking-tight text-zinc-950">
            {releaseType}
          </h2>

          <div className="mt-2 h-1 w-12 rounded-full bg-zinc-950" />

          <p className="mt-3 text-sm text-zinc-500">
            All records are unique items, so there is only one copy available of
            each release.
          </p>

          {loading && (
            <p className="mt-8 text-center text-sm font-medium text-zinc-500">
              Loading records...
            </p>
          )}

          {error && (
            <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
              <p className="text-sm font-medium text-red-700">{error}</p>
            </div>
          )}
        </div>

        <Cards
          filteredAlbums={filteredAlbums}
          setReleaseType={setReleaseType}
        />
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

            <Link
              to="/admin/login"
              className="rounded-md border border-zinc-700 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 transition hover:border-zinc-500 hover:bg-zinc-900 hover:text-white"
            >
              Staff Login
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Home;
