"use client";

import { useState } from "react";

type Props = {
  productId: string;
};

export default function AddWishlistButton({ productId }: Props) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  function handleClick() {
    setIsWishlisted(!isWishlisted);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`mt-2 w-full text-xs py-2 rounded border transition-colors font-medium
        ${
          isWishlisted
            ? "bg-stone-800 text-white border-stone-800"
            : "bg-white text-stone-600 border-stone-200 hover:border-stone-800 hover:text-stone-800"
        }`}
    >
      {isWishlisted ? "✓ Ditambahkan" : "♡ Wishlist"}
    </button>
  );
}
