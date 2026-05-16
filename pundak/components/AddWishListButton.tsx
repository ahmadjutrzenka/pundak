"use client";

import { useState } from "react";
import Swal from "sweetalert2";

type Props = {
  productId: string;
};

export default function AddWishlistButton({ productId }: Props) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [wishlistId, setWishlistId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleClick() {
    setIsLoading(true);

    try {
      if (isWishlisted && wishlistId) {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_SITE_URL}/api/wishlist/${wishlistId}`,
          {
            method: "DELETE",
          },
        );

        if (res.ok) {
          setIsWishlisted(false);
          setWishlistId(null);
        } else {
          Swal.fire({
            icon: "error",
            title: "Error",
            text: "Gagal menghapus dari wishlist.",
          });
        }
        return;
      }

      const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/wishlist`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      });

      if (res.status === 401) {
        Swal.fire({
          icon: "warning",
          title: "Belum Login",
          text: "Silakan login terlebih dahulu.",
        }).then(() => {
          window.location.href = `${process.env.NEXT_PUBLIC_SITE_URL}/login`;
        });
        return;
      }

      if (res.ok) {
        const data = await res.json();
        setIsWishlisted(true);
        setWishlistId(data.insertedId);
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Gagal menambahkan ke wishlist.",
        });
      }
    } catch (error) {
      Swal.fire({ icon: "error", title: "Error", text: "Terjadi kesalahan." });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isLoading}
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
