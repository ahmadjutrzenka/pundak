"use client";

import Swal from "sweetalert2";

export default function LogoutButton() {
  async function handleLogout() {
    await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/logout`, {
      method: "DELETE",
    });
    window.location.href = `${process.env.NEXT_PUBLIC_SITE_URL}/login`;
  }

  return (
    <button
      onClick={handleLogout}
      className="hover:text-[#C41E3A] transition-colors whitespace-nowrap text-xs"
    >
      Logout
    </button>
  );
}
