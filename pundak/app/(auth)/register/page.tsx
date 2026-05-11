import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-red-800 px-4">
      <div className="w-full max-w-md bg-white border border-stone-200 rounded-md px-8 py-10 shadow-sm">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-stone-800">Buat Akun</h1>
          <p className="text-sm text-stone-400 mt-1">
            Bergabung bersama Pundak Nusantara
          </p>
        </div>

        <form className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="name"
              className="text-sm font-medium text-stone-700"
            >
              Nama Lengkap
            </label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Nama kamu"
              className="border border-stone-200 rounded px-4 py-2.5 text-sm text-zinc-800 focus:outline-none focus:border-stone-400 placeholder:text-stone-300"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="username"
              className="text-sm font-medium text-stone-700"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              name="username"
              placeholder="username_kamu"
              className="border border-stone-200 rounded px-4 py-2.5 text-sm text-zinc-800 focus:outline-none focus:border-stone-400 placeholder:text-stone-300"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="email"
              className="text-sm font-medium text-stone-700"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@example.com"
              className="border border-stone-200 rounded px-4 py-2.5 text-sm text-zinc-800 focus:outline-none focus:border-stone-400 placeholder:text-stone-300"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="text-sm font-medium text-stone-700"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="Min. 5 karakter"
              className="border border-stone-200 rounded px-4 py-2.5 text-sm text-zinc-800 focus:outline-none focus:border-stone-400 placeholder:text-stone-300"
            />
          </div>

          <button
            type="submit"
            className="mt-2 bg-emerald-800 text-white py-2.5 rounded text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            Daftar
          </button>
        </form>

        <p className="text-center text-sm text-stone-400 mt-6">
          Sudah punya akun?{" "}
          <Link
            href="/login"
            className="text-stone-700 font-medium hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
