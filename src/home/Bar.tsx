interface TypeBarProps {
  bar: string;
  setBar: React.Dispatch<React.SetStateAction<string>>;
  selectBar: string;
  setSelectBar: React.Dispatch<React.SetStateAction<string>>;
}

function Bar({ selectBar, setSelectBar, bar, setBar }: TypeBarProps) {
  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBar(e.target.value);
  };

  const handleChangeSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectBar(e.target.value);
    setBar("");
  };

  return (
    <div className="flex w-full overflow-hidden rounded-full bg-white">
      <input
        className="flex-1 px-5 py-2.5 text-zinc-900 outline-none"
        type="text"
        placeholder="Search for..."
        value={bar}
        onChange={handleChangeInput}
      />

      <select
        className="border-l border-zinc-200 bg-white px-4 text-zinc-700 outline-none"
        value={selectBar}
        onChange={handleChangeSelect}
      >
        <option value="name">Name</option>
        <option value="artist">Artist</option>
        <option value="genre">Genre</option>
      </select>
    </div>
  );
}

export default Bar;
