"use client";

import Swal from "sweetalert2";

export default function LogoutButton() {
  async function handleLogout() {
    await fetch("/api/logout", { method: "DELETE" });
    window.location.href = "/login";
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
