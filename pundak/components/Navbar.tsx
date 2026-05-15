import Link from "next/link";
import { cookies } from "next/headers";
import LogoutButton from "./LogoutButton";

export default async function Navbar() {
  const cookieStore = await cookies();
  const isLoggedIn = !!cookieStore.get("Authorization");

  return (
    <header className="bg-white border-b border-stone-100 sticky top-0 z-50">
      <div className="w-full px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <img
              src="https://palanusantara.com/wp-content/uploads/2023/08/Asset-1pala.png"
              alt="PUNDAK Logo"
              width={32}
              height={32}
              className="object-contain"
            />
          </Link>

          <nav className="flex items-center gap-5 text-xs font-medium text-[#111111]">
            <Link
              href="/"
              className="hover:text-[#C41E3A] transition-colors whitespace-nowrap"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="hover:text-[#C41E3A] transition-colors whitespace-nowrap"
            >
              Shop
            </Link>
            <Link
              href="/wishlist"
              className="hover:text-[#C41E3A] transition-colors whitespace-nowrap"
            >
              Wishlist
            </Link>
            <Link
              href="/products"
              className="bg-[#C41E3A] text-white text-[10px] px-3 py-1 font-bold
                         tracking-widest hover:bg-[#a01830] transition-colors whitespace-nowrap"
            >
              SALE
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-5 text-xs text-[#111111] flex-shrink-0">
          {isLoggedIn ? (
            <LogoutButton />
          ) : (
            <>
              <Link
                href="/login"
                className="hover:text-[#C41E3A] transition-colors whitespace-nowrap"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="hover:text-[#C41E3A] transition-colors whitespace-nowrap"
              >
                Register
              </Link>
            </>
          )}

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
        </div>
      </div>
    </header>
  );
}
