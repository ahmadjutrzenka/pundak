import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-stone-800 text-white sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="font-bold tracking-widest uppercase hover:text-stone-300 transition-colors"
        >
          PALA Nusantara
        </Link>

        <nav className="flex items-center gap-8 text-sm">
          <Link href="/" className="hover:text-stone-300 transition-colors">
            Home
          </Link>
          <Link
            href="/products"
            className="hover:text-stone-300 transition-colors"
          >
            Shop
          </Link>
          <Link
            href="/wishlist"
            className="hover:text-stone-300 transition-colors"
          >
            Wishlist
          </Link>
        </nav>

        <div className="flex items-center gap-4 text-sm">
          <Link
            href="/login"
            className="hover:text-stone-300 transition-colors"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="border border-white px-4 py-1.5 rounded hover:bg-white
                       hover:text-stone-800 transition-colors"
          >
            Register
          </Link>
        </div>
      </div>
    </header>
  );
}
