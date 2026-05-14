"use client";
import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const name = formData.get("name") as string;
    const username = formData.get("username") as string;

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password, name, username }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Terjadi kesalahan saat mendaftar.");
      } else {
        window.location.href = "/login";
      }
    } catch (error) {
      setError("Terjadi kesalahan saat mendaftar.");
    }
  }

  return (
    <main className="flex-1 flex items-center justify-center py-20 px-6 bg-white">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <h1 className="text-2xl font-bold tracking-widest uppercase">
            Buat Akun
          </h1>
          <div className="w-8 h-0.5 bg-[#C41E3A] mx-auto mt-3" />
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="name"
              className="text-[10px] font-bold tracking-widest uppercase text-stone-400"
            >
              Nama Lengkap
            </label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Nama kamu"
              className="border-b border-stone-200 py-2 text-sm bg-transparent
                         focus:outline-none focus:border-[#C41E3A]
                         placeholder:text-stone-300 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="username"
              className="text-[10px] font-bold tracking-widest uppercase text-stone-400"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              name="username"
              placeholder="username_kamu"
              className="border-b border-stone-200 py-2 text-sm bg-transparent
                         focus:outline-none focus:border-[#C41E3A]
                         placeholder:text-stone-300 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="text-[10px] font-bold tracking-widest uppercase text-stone-400"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@example.com"
              className="border-b border-stone-200 py-2 text-sm bg-transparent
                         focus:outline-none focus:border-[#C41E3A]
                         placeholder:text-stone-300 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="password"
              className="text-[10px] font-bold tracking-widest uppercase text-stone-400"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="Min. 5 karakter"
              className="border-b border-stone-200 py-2 text-sm bg-transparent
                         focus:outline-none focus:border-[#C41E3A]
                         placeholder:text-stone-300 transition-colors"
            />
          </div>
          {error && <p className="text-xs text-[#C41E3A]">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-4 bg-[#111111] text-white py-3 text-xs font-bold
                       tracking-widest uppercase hover:bg-[#C41E3A] transition-colors"
          >
            {loading ? "Loading..." : "Daftar"}
          </button>
        </form>

        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-stone-100" />
          <span className="text-[10px] text-stone-300 tracking-widest uppercase">
            atau
          </span>
          <div className="flex-1 h-px bg-stone-100" />
        </div>

        <p className="text-center text-xs text-stone-400 tracking-wide">
          Sudah punya akun?{" "}
          <Link
            href="/login"
            className="font-bold text-[#111111] uppercase tracking-widest
                       hover:text-[#C41E3A] transition-colors"
          >
            Sign In
          </Link>
        </p>
      </div>
    </main>
  );
}
