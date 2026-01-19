import { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [value, setValue] = useState("");

  return (
    <div className="flex items-center gap-3 w-full">
      <input
        type="text"
        placeholder="Which pokemon?"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="flex-1 px-4 py-2 rounded-md bg-gray-100 outline-none"
      />
      <button
        onClick={() => value && onSearch(value)}
        className="bg-pink-500 text-white px-5 py-2 rounded-md hover:bg-pink-600"
      >
        Fetch
      </button>
    </div>
  );
};

export default SearchBar;
