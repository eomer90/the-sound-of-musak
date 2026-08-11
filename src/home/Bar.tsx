interface TypeBarProps {
  bar: string;
  setBar: React.Dispatch<React.SetStateAction<string>>;
}

function Bar({ bar, setBar }: TypeBarProps) {
  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBar(e.target.value);
  };

  return (
    <div className="flex w-full overflow-hidden rounded-full bg-white">
      <input
        className="flex-1 px-5 py-2.5 text-zinc-900 outline-none"
        type="text"
        placeholder="Search albums, artists and more..."
        value={bar}
        onChange={handleChangeInput}
      />
    </div>
  );
}

export default Bar;
