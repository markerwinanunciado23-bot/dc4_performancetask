
"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <button
      onClick={() => setIsFavorited(!isFavorited)}
      className={`mt-6 rounded-xl px-6 py-3 font-semibold transition-all duration-200 ${
        isFavorited
          ? "bg-green-600 text-white hover:bg-green-700"
          : "bg-blue-700 text-white hover:bg-blue-800"
      }`}
    >
      {isFavorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}
