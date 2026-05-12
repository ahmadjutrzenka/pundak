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
      className={`w-full py-2.5 text-xs font-bold tracking-widest uppercase
                  transition-colors duration-200
        ${
          isWishlisted
            ? "bg-[#C41E3A] text-white"
            : "bg-white text-[#111111] hover:bg-[#C41E3A] hover:text-white"
        }`}
    >
      {isWishlisted ? "✓ Wishlisted" : "♡ Wishlist"}
    </button>
  );
}
