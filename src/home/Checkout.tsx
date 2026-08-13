import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { AlbumWithImages } from "../types/AlbumWithImages";

const SERVER = "http://localhost:3000";
const ROUTE = "/albums";

interface Props {
  cart: string[];
  setCart: React.Dispatch<React.SetStateAction<string[]>>;
}

function Checkout({ cart, setCart }: Props) {
  const [albumsCheck, setAlbumsCheck] = useState<AlbumWithImages[]>([]);

  const navigate = useNavigate();

  const getCart = async () => {
    try {
      const req = await fetch(SERVER + ROUTE);
      const result = await req.json();

      const albumsToCheck = result.collection.filter((a: AlbumWithImages) =>
        cart.includes(a._id),
      );

      setAlbumsCheck(albumsToCheck);
    } catch (error) {
      console.log(error);
    }
  };

  const updateAlbums = async () => {
    try {
      const ids = albumsCheck.map((album) => album._id);

      const req = await fetch(SERVER + ROUTE, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ids }),
      });

      if (!req.ok) {
        throw new Error("Error updating albums");
      }

      const result = await req.json();

      console.log(result);

      setCart([]);
      setAlbumsCheck([]);
    } catch (error) {
      console.log(error);
    }
  };

  const totalPrice = albumsCheck.reduce((acc, album) => acc + album.price, 0);

  useEffect(() => {
    getCart();
  }, []);

  return (
    <>
      <header className="bg-zinc-950 text-white">
        <div className="border-b border-zinc-800">
          <div className="mx-auto flex max-w-7xl items-center px-6 py-4">
            <Link to="/" className="shrink-0">
              <h1 className="text-3xl font-black tracking-tight">
                The Sound Of Musak | Record Store
              </h1>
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

      <main className="min-h-screen bg-zinc-100 px-6 py-10">
        <div className="mx-auto max-w-5xl">
          <h1 className="mb-8 text-3xl font-bold text-zinc-900">
            Order Summary
          </h1>

          {albumsCheck.length > 0 ? (
            <>
              <div className="space-y-4">
                {albumsCheck.map((a) => (
                  <div
                    key={a._id}
                    className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-5 shadow-sm"
                  >
                    <div>
                      <p className="text-xl font-bold text-zinc-900">
                        {a.name}
                      </p>

                      <p className="mt-1 text-zinc-500">{a.artist}</p>
                    </div>

                    <p className="text-lg font-bold text-zinc-950">
                      ${a.price.toLocaleString()} MXN
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-zinc-300 pt-6">
                <div className="ml-auto max-w-sm">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-lg font-medium text-zinc-600">
                      Total
                    </span>

                    <span className="text-2xl font-black text-zinc-950">
                      ${totalPrice.toLocaleString()} MXN
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => navigate("/cart")}
                      className="flex-1 rounded-lg border border-zinc-300 bg-white px-6 py-3 font-semibold text-zinc-700 transition hover:bg-zinc-100"
                    >
                      ← Back to Cart
                    </button>

                    <button
                      onClick={updateAlbums}
                      className="flex-1 rounded-lg bg-zinc-950 px-6 py-3 font-semibold text-white transition hover:bg-zinc-800"
                    >
                      Buy
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="rounded-xl bg-white p-10 text-center shadow-sm">
              <p className="text-zinc-500">Your cart is empty.</p>

              <Link
                to="/"
                className="mt-4 inline-block rounded-lg bg-zinc-950 px-6 py-3 font-semibold text-white hover:bg-zinc-800"
              >
                Continue shopping
              </Link>
            </div>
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

export default Checkout;
