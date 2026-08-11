import { useState } from "react";
import type { NewAlbum } from "../types/NewAlbum";

const SERVER = "http://localhost:3000";
const ROUTE = "/albums";

const defaulState: NewAlbum = {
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
};

function AdminForm() {
  const [album, setAlbum] = useState<NewAlbum>(defaulState);
  const [frontImage, setFrontImage] = useState<File | null>(null);
  const [backImage, setBackImage] = useState<File | null>(null);

  const postAlbum = async (
    data: NewAlbum,
    frontImage: File | null,
    backImage: File | null,
  ) => {
    try {
      const formData = new FormData();

      formData.append("name", data.name);
      formData.append("artist", data.artist);
      formData.append("price", String(data.price));
      formData.append("condition", data.condition);
      formData.append("format", data.format);
      formData.append("label", data.label);
      formData.append("country", data.country);
      formData.append("year", data.year);
      formData.append("genre", data.genre);
      formData.append("availability", String(data.availability));
      formData.append("desc", data.desc);

      if (frontImage) {
        formData.append("frontImage", frontImage);
      }

      if (backImage) {
        formData.append("backImage", backImage);
      }

      const req = await fetch(SERVER + ROUTE, {
        method: "POST",
        body: formData,
      });

      const result = await req.json();

      console.log(result);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setAlbum({ ...album, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    await postAlbum(album, frontImage, backImage);

    setAlbum(defaulState);
    setFrontImage(null);
    setBackImage(null);
  };

  return (
    <main className="min-h-screen bg-zinc-100 px-6 py-10">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950">
            Add New Record
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Add a new record to the Metal Vault collection.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-zinc-800">
                Album Name
              </span>

              <input
                type="text"
                name="name"
                value={album.name}
                onChange={handleChange}
                placeholder="Enter album name"
                className="rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-zinc-800">
                Artist
              </span>

              <input
                type="text"
                name="artist"
                value={album.artist}
                onChange={handleChange}
                placeholder="Enter artist name"
                className="rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-zinc-800">Genre</span>

              <input
                type="text"
                name="genre"
                value={album.genre}
                onChange={handleChange}
                placeholder="e.g. Heavy Metal"
                className="rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-zinc-800">Price</span>

              <input
                type="number"
                name="price"
                value={album.price}
                onChange={handleChange}
                placeholder="0"
                className="rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-zinc-800">
                Condition
              </span>

              <select
                name="condition"
                value={album.condition}
                onChange={handleChange}
                className="rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200"
              >
                <option value="Sealed">Sealed</option>
                <option value="Near Mint">Near Mint</option>
                <option value="Very Good Plus">Very Good Plus</option>
                <option value="Very Good">Very Good</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
                <option value="Poor">Poor</option>
              </select>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-zinc-800">
                Format
              </span>

              <input
                type="text"
                name="format"
                value={album.format}
                onChange={handleChange}
                placeholder="e.g. Vinyl, CD"
                className="rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-zinc-800">
                Record Label
              </span>

              <input
                type="text"
                name="label"
                value={album.label}
                onChange={handleChange}
                placeholder="e.g. Nuclear Blast"
                className="rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-zinc-800">
                Country
              </span>

              <input
                type="text"
                name="country"
                value={album.country}
                onChange={handleChange}
                placeholder="e.g. Sweden"
                className="rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-zinc-800">
                Edition / Year
              </span>

              <input
                type="text"
                name="year"
                value={album.year}
                onChange={handleChange}
                placeholder="e.g. 1982"
                className="rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-zinc-800">
                Availability
              </span>

              <select
                name="availability"
                value={String(album.availability)}
                onChange={handleChange}
                className="rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200"
              >
                <option value="true">In Stock</option>
                <option value="false">Out of Stock</option>
              </select>
            </label>
          </div>

          <label className="mt-6 flex flex-col gap-2">
            <span className="text-sm font-semibold text-zinc-800">
              Description
            </span>

            <input
              name="desc"
              value={album.desc}
              onChange={handleChange}
              placeholder="Describe the record..."
              className="resize-none rounded-md border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200"
            />
          </label>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-zinc-800">
                Front Cover
              </span>

              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  setFrontImage(e.target.files?.[0] ?? null);
                }}
                className="rounded-md border border-zinc-300 bg-white p-2 text-sm text-zinc-600 file:mr-4 file:rounded-md file:border-0 file:bg-zinc-950 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-zinc-800"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-zinc-800">
                Back Cover
              </span>

              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  setBackImage(e.target.files?.[0] ?? null);
                }}
                className="rounded-md border border-zinc-300 bg-white p-2 text-sm text-zinc-600 file:mr-4 file:rounded-md file:border-0 file:bg-zinc-950 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-zinc-800"
              />
            </label>
          </div>

          <div className="mt-8 flex justify-end border-t border-zinc-200 pt-6">
            <button
              type="submit"
              className="rounded-md bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2"
            >
              Add Record
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default AdminForm;
