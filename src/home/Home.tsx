import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Cards from "./Cards";
import Bar from "./Bar";
import type { AlbumWithImages } from "../types/AlbumWithImages";

const SERVER = "http://localhost:3000";
const ROUTE = "/albums";

function Home() {
  const [albums, setAlbums] = useState<AlbumWithImages[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [selectBar, setSelectBar] = useState<string>("name");
  const [bar, setBar] = useState<string>("");

  const getAlbums = async () => {
    try {
      const req = await fetch(SERVER + ROUTE);
      const result = await req.json();
      if (!req.ok) {
        throw new Error(result.mensaje);
      }
      setAlbums(result.coleccion);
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

  const filteredAlbums = albums.filter((a) => {
    if (selectBar === "name") {
      return a.name.toLowerCase().includes(bar.toLowerCase());
    } else if (selectBar === "artist") {
      return a.artist.toLowerCase().includes(bar.toLowerCase());
    } else if (selectBar === "genre") {
      return a.genre.toLowerCase().includes(bar.toLowerCase());
    } else {
      return true;
    }
  });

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
              <Bar
                selectBar={selectBar}
                setSelectBar={setSelectBar}
                bar={bar}
                setBar={setBar}
              />
            </div>

            <button className="text-2xl hover:text-zinc-400">🛒</button>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 py-4">
          <p className="text-zinc-400">
            The best place to buy new and used CDs, specializing mainly in rock
            and metal, with a selection of jazz, classical, and other genres.
          </p>
        </div>
      </header>

      <main>
        <div>
          {loading && <p>Loading records...</p>}
          {error && <p>{error}</p>}
        </div>
        <div>
          <Cards filteredAlbums={filteredAlbums} />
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

          <div className="mt-8 border-t border-zinc-800 pt-6">
            <p className="text-sm text-zinc-500">
              © 2026 The Sound of Musak. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Home;
