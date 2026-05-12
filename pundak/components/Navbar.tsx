import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-white border-b border-stone-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-[#C41E3A] flex items-center justify-center">
            <span className="text-white text-xs font-bold tracking-tight">
              P
            </span>
          </div>
          <span className="font-bold text-sm tracking-widest uppercase text-[#111111]">
            pala.
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm text-[#111111]">
          <Link href="/" className="hover:text-[#C41E3A] transition-colors">
            Home
          </Link>
          <Link
            href="/products"
            className="hover:text-[#C41E3A] transition-colors"
          >
            Shop
          </Link>
          <Link
            href="/wishlist"
            className="hover:text-[#C41E3A] transition-colors"
          >
            Wishlist
          </Link>
          <Link
            href="/products"
            className="bg-[#C41E3A] text-white text-xs px-3 py-1 font-bold tracking-widest hover:bg-[#a01830] transition-colors"
          >
            SALE
          </Link>
        </nav>

        <div className="flex items-center gap-6 text-sm text-[#111111]">
          <Link
            href="/login"
            className="hover:text-[#C41E3A] transition-colors hidden md:block"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="hover:text-[#C41E3A] transition-colors hidden md:block"
          >
            Register
          </Link>
          <button
            className="hover:text-[#C41E3A] transition-colors"
            aria-label="Search"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0Z"
              />
            </svg>
          </button>
          <button
            className="hover:text-[#C41E3A] transition-colors"
            aria-label="Cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
