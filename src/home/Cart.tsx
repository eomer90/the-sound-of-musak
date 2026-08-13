import type { AlbumWithImages } from "../types/AlbumWithImages";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

interface CartProp {
  cart: string[];
  setCart: React.Dispatch<React.SetStateAction<string[]>>;
  itemsInCart: number;
}

const SERVER = "http://localhost:3000";
const ROUTE = "/albums";

function Cart({ itemsInCart, cart, setCart }: CartProp) {
  const [cartAlbums, setCartAlbums] = useState<AlbumWithImages[]>([]);

  const navigate = useNavigate();

  const deleteFromCart = (id: string) => {
    setCart(cart.filter((albumId) => albumId !== id));
  };

  const getCart = async () => {
    try {
      const req = await fetch(SERVER + ROUTE);
      const result = await req.json();
      const albumsInCart = result.collection.filter((a: AlbumWithImages) =>
        cart.includes(a._id),
      );
      setCartAlbums(albumsInCart);
    } catch (error) {
      console.log(error);
    }
  };

  const totalPrice = cartAlbums.reduce((acc, p) => acc + p.price, 0);

  useEffect(() => {
    getCart();
  }, [cart]);

  useEffect(() => {
    console.log(cartAlbums);
  }, [cartAlbums]);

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

            <Link
              to="/Cart"
              className="relative ml-auto text-2xl transition hover:text-zinc-400"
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

      <main className="min-h-screen bg-zinc-100 px-6 py-10">
        <div className="mx-auto max-w-5xl">
          <h1 className="mb-8 text-3xl font-black tracking-tight text-zinc-950">
            Shopping Cart
          </h1>

          {cartAlbums.length === 0 ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-zinc-200 bg-white p-10 text-center shadow-sm">
              <div className="mb-4 text-5xl">🛒</div>

              <h2 className="text-2xl font-bold text-zinc-950">
                Your cart is empty
              </h2>

              <p className="mt-2 max-w-md text-sm text-zinc-500">
                You haven't added any records to your cart yet. Browse our
                collection and find something you like.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {cartAlbums.map((a) => (
                  <article
                    key={a._id}
                    className="flex items-center gap-6 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                  >
                    <div className="h-28 w-28 shrink-0 overflow-hidden rounded-lg bg-zinc-100">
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

                      <p className="mt-3 text-lg font-bold text-zinc-950">
                        ${a.price.toLocaleString()} MXN
                      </p>
                    </div>

                    <button
                      className="rounded-md border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                      onClick={() => deleteFromCart(a._id)}
                    >
                      Delete from cart
                    </button>
                  </article>
                ))}
              </div>

              <div className="mt-8 flex flex-col items-end border-t border-zinc-300 pt-6">
                <div className="mb-4 flex w-full max-w-sm items-center justify-between">
                  <span className="text-lg font-medium text-zinc-600">
                    Total
                  </span>

                  <span className="text-2xl font-black text-zinc-950">
                    ${totalPrice.toLocaleString()} MXN
                  </span>
                </div>

                <button
                  className="w-full max-w-sm rounded-md bg-zinc-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-zinc-800"
                  onClick={() => navigate("/checkout")}
                >
                  Proceed to Checkout
                </button>
              </div>
            </>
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

export default Cart;
