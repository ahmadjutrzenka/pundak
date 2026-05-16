"use client";
import Link from "next/link";
import { useState, SubmitEvent } from "react";
import Swal from "sweetalert2";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        Swal.fire({
          icon: "error",
          title: "Gagal!",
          text: data.message || "Terjadi kesalahan saat masuk.",
        });
      } else {
        Swal.fire({
          icon: "success",
          title: "Berhasil!",
          text: "Anda berhasil masuk.",
        }).then(() => {
          window.location.href = "/";
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Gagal!",
        text: "Terjadi kesalahan saat masuk.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex-1 flex items-center justify-center py-20 px-6 bg-white">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <h1 className="text-2xl font-bold tracking-widest uppercase">
            Sign In
          </h1>
          <div className="w-8 h-0.5 bg-[#C41E3A] mx-auto mt-3" />
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              placeholder="••••••••"
              className="border-b border-stone-200 py-2 text-sm bg-transparent
                         focus:outline-none focus:border-[#C41E3A]
                         placeholder:text-stone-300 transition-colors"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-4 bg-[#111111] text-white py-3 text-xs font-bold
                       tracking-widest uppercase hover:bg-[#C41E3A] transition-colors"
          >
            {loading ? "Loading..." : "Sign In"}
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
          Belum punya akun?{" "}
          <Link
            href="/register"
            className="font-bold text-[#111111] uppercase tracking-widest
                       hover:text-[#C41E3A] transition-colors"
          >
            Daftar
          </Link>
        </p>
      </div>
    </main>
  );
}
