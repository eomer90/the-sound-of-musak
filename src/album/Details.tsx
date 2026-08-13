import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { AlbumWithImages } from "../types/AlbumWithImages";
import { Link } from "react-router-dom";
import Modal from "../modals/Modal";

const SERVER = "http://localhost:3000";
const ROUTE = "/albums";

const defaultState: AlbumWithImages = {
  _id: "",
  name: "",
  artist: "",
  price: 0,
  condition: "Sealed",
  format: "",
  label: "",
  country: "",
  year: "",
  genre: "",
  availability: true,
  desc: "",
  frontImage: "",
  backImage: "",
};

interface CartProp {
  itemsInCart: number;
  cart: string[];
  setCart: React.Dispatch<React.SetStateAction<string[]>>;
}

function Details({ itemsInCart, cart, setCart }: CartProp) {
  const [selectedAlbum, setSelectedAlbum] =
    useState<AlbumWithImages>(defaultState);
  const [showBack, setShowBack] = useState<boolean>(false);
  const [addedText, setAddedText] = useState<string>("");
  const [openModal, setOpenModal] = useState<boolean>(false);

  const { id } = useParams();

  const getSelectedAlbum = async () => {
    try {
      const req = await fetch(`${SERVER}${ROUTE}/${id}`);
      const result = await req.json();
      setSelectedAlbum(result.album);
      console.log(result);
    } catch (error) {
      console.log(error);
    }
  };

  const addToCart = () => {
    if (cart.includes(selectedAlbum._id)) {
      setAddedText(`${selectedAlbum.name} is already in cart`);
    } else {
      setCart([...cart, selectedAlbum._id]);
      setAddedText(`${selectedAlbum.name} was added to cart`);
    }

    setOpenModal(true);
  };

  useEffect(() => {
    getSelectedAlbum();
  }, [id]);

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
        {selectedAlbum && (
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 gap-10 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
              <div>
                <div className="flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-zinc-100">
                  <img
                    src={
                      showBack
                        ? selectedAlbum.backImage
                        : selectedAlbum.frontImage
                    }
                    alt={`${selectedAlbum.name} ${
                      showBack ? "back cover" : "front cover"
                    }`}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="mt-4 flex justify-center gap-3">
                  <button
                    onClick={() => setShowBack(false)}
                    className={`rounded-md px-5 py-2 text-sm font-medium transition ${
                      !showBack
                        ? "bg-zinc-950 text-white"
                        : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100"
                    }`}
                  >
                    Front
                  </button>

                  <button
                    onClick={() => setShowBack(true)}
                    className={`rounded-md px-5 py-2 text-sm font-medium transition ${
                      showBack
                        ? "bg-zinc-950 text-white"
                        : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100"
                    }`}
                  >
                    Back
                  </button>
                </div>
              </div>

              <div className="flex flex-col justify-center">
                <p className="mb-2 text-sm font-medium uppercase tracking-wider text-zinc-500">
                  {selectedAlbum.genre}
                </p>

                <h1 className="text-4xl font-bold tracking-tight text-zinc-950">
                  {selectedAlbum.name}
                </h1>

                <p className="mt-2 text-xl text-zinc-600">
                  {selectedAlbum.artist}
                </p>

                <div className="my-6 border-t border-zinc-200" />

                <p className="text-3xl font-bold text-zinc-950">
                  ${selectedAlbum.price.toLocaleString()} MXN
                </p>

                <div className="mt-5">
                  <p className="text-sm font-semibold text-zinc-500">
                    Condition
                  </p>

                  <span className="mt-2 inline-block rounded-full border border-zinc-300 bg-zinc-50 px-4 py-2 text-sm text-zinc-700">
                    {selectedAlbum.condition}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-y-4 border-y border-zinc-200 py-6">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-zinc-400">
                      Format
                    </p>
                    <p className="mt-1 font-medium text-zinc-800">
                      {selectedAlbum.format}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wide text-zinc-400">
                      Record Label
                    </p>
                    <p className="mt-1 font-medium text-zinc-800">
                      {selectedAlbum.label}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wide text-zinc-400">
                      Country
                    </p>
                    <p className="mt-1 font-medium text-zinc-800">
                      {selectedAlbum.country}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wide text-zinc-400">
                      Year
                    </p>
                    <p className="mt-1 font-medium text-zinc-800">
                      {selectedAlbum.year}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wide text-zinc-400">
                      Genre
                    </p>
                    <p className="mt-1 font-medium text-zinc-800">
                      {selectedAlbum.genre}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wide text-zinc-400">
                      Availability
                    </p>
                    <p
                      className={`mt-1 font-medium ${
                        selectedAlbum.availability
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {selectedAlbum.availability ? "In Stock" : "Out of Stock"}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
                    Description
                  </h2>

                  <p className="mt-2 leading-7 text-zinc-600">
                    {selectedAlbum.desc}
                  </p>
                </div>

                <button
                  disabled={!selectedAlbum.availability}
                  className="mt-8 w-full rounded-md bg-zinc-950 px-6 py-3 font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-300"
                  onClick={addToCart}
                >
                  {selectedAlbum.availability ? "Add to Cart" : "Out of Stock"}
                </button>
              </div>
            </div>
          </div>
        )}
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
      <Modal
        addedText={addedText}
        openModal={openModal}
        setOpenModal={setOpenModal}
      />
    </>
  );
}

export default Details;
