"use client";

import { useState } from "react";

type Props = {
  onSearch: (query: string) => void;
};

export default function SearchBar({ onSearch }: Props) {
  const [query, setQuery] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setQuery(e.target.value);
    onSearch(e.target.value);
  }

  return (
    <div className="relative max-w-md mb-8">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Cari produk..."
        className="w-full border border-stone-200 rounded px-4 py-2.5 pl-10 text-sm
                   bg-white focus:outline-none focus:border-stone-400
                   placeholder:text-stone-300"
      />
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-300 text-sm">
        🔍
      </span>
    </div>
  );
}
