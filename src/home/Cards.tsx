import { useNavigate } from "react-router-dom";
import { useState } from "react";

import type { AlbumWithImages } from "../types/AlbumWithImages";

interface TypeCardsProps {
  filteredAlbums: AlbumWithImages[];
  setReleaseType: React.Dispatch<React.SetStateAction<string>>;
}

function Cards({ filteredAlbums, setReleaseType }: TypeCardsProps) {
  const [page, setPage] = useState<number>(1);
  const navigate = useNavigate();

  const albumsXPage = 8;

  const indexLast = page * albumsXPage;
  const indexOne = indexLast - albumsXPage;

  const albumScreen = filteredAlbums.slice(indexOne, indexLast);

  if (page === 1) {
    setReleaseType("New Releases");
  } else {
    setReleaseType("Old Releases");
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {albumScreen.map((album) => (
          <article
            key={album._id}
            className="group overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:border-zinc-600 hover:shadow-2xl"
          >
            <div className="aspect-square overflow-hidden bg-zinc-900">
              <img
                src={album.frontImage}
                alt={`${album.name} album cover`}
                className={`h-full w-full object-cover transition duration-500 ${
                  album.availability
                    ? "group-hover:scale-105"
                    : "grayscale opacity-50"
                }`}
              />
            </div>

            <div className="p-5">
              <h2 className="truncate text-lg font-bold">{album.name}</h2>

              <p className="mt-1 text-sm text-zinc-400">{album.artist}</p>

              <p className="mt-2 text-sm font-semibold">
                {album.availability ? (
                  <span className="text-green-400">● In Stock</span>
                ) : (
                  <span className="text-red-400">● Out of Stock</span>
                )}
              </p>

              <div className="mt-4 flex items-center justify-between">
                <p className="text-xl font-bold">
                  ${album.price.toLocaleString()} MXN
                </p>

                <span className="text-xs text-zinc-500">{album.genre}</span>
              </div>

              <div className="mt-3">
                <span className="inline-block rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-400">
                  {album.condition}
                </span>
              </div>

              <button
                onClick={() => navigate(`/albums/${album._id}`)}
                className="mt-5 w-full rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                View Details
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
          ← Back
        </button>

        <span className="flex h-9 min-w-9 items-center justify-center rounded-md bg-zinc-950 px-3 text-sm font-semibold text-white">
          {page}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={indexLast >= filteredAlbums.length}
          className="rounded-md border border-zinc-300 bg-white px-5 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export default Cards;
