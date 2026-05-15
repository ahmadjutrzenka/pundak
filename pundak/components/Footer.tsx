import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="bg-white border-t border-stone-100 py-14 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="flex flex-col gap-6">
            <div>
              <h4 className="text-[10px] font-bold tracking-widest uppercase text-[#111111] mb-4">
                About Us
              </h4>
              <ul className="flex flex-col gap-2">
                <li>
                  <Link
                    href="/"
                    className="text-xs text-stone-500 hover:text-[#C41E3A] transition-colors"
                  >
                    Store locations
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="text-xs text-stone-500 hover:text-[#C41E3A] transition-colors"
                  >
                    Career
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] font-bold tracking-widest uppercase text-[#111111] mb-1">
                News & Updates
              </h4>
              <p className="text-xs text-stone-400 mb-4">
                Subscribe to get the latest on sales, new releases and more...
              </p>
              <div className="flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="Email"
                  className="border-b border-stone-200 py-1.5 text-xs bg-transparent
                             focus:outline-none focus:border-[#C41E3A]
                             placeholder:text-stone-300 transition-colors"
                />
                <button
                  type="button"
                  className="self-start bg-[#111111] text-white text-[10px] font-bold
                             tracking-widest uppercase px-6 py-2 mt-1
                             hover:bg-[#C41E3A] transition-colors"
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold tracking-widest uppercase text-[#111111] mb-4">
              FAQ
            </h4>
            <ul className="flex flex-col gap-2">
              {[
                "How to Order",
                "Corporate Order",
                "Shipping",
                "Order",
                "Return/policy",
                "Legitimacy",
                "Terms of Service",
                "Privacy Policy",
                "How to Care",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="/"
                    className="text-xs text-stone-500 hover:text-[#C41E3A] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div
              className="inline-block bg-[#C41E3A] text-white text-[10px] font-bold
                            tracking-widest uppercase px-4 py-1.5 mb-4"
            >
              Contact
            </div>
            <div className="flex flex-col gap-3 text-xs text-stone-500">
              <p className="font-semibold text-[#111111]">Customer Service:</p>
              <p>+62-811-2074-435</p>
              <p>service@pundak.com</p>
              <p className="mt-2">
                Kaum Cipaganti 44/35A Bandung,
                <br />
                40161 Indonesia
              </p>
              <p>+62 22 203 5262</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-[#C41E3A] flex items-center justify-center">
                <span className="text-white text-sm font-bold">P</span>
              </div>
              <span className="font-black text-sm tracking-widest text-[#C41E3A] lowercase">
                pundak.
              </span>
            </div>

            <p className="text-[10px] font-bold tracking-widest uppercase text-[#C41E3A]">
              Conveying the story of Nusantara through design
            </p>

            <p className="text-xs text-stone-500 leading-relaxed">
              PUNDAK is a Design-Driven Company promoting design values in every
              crafted product. PUNDAK bears a mission to make the best use of
              Nusantara's potential to be transformed into a contemporary
              product that is accessible for all.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border-t border-stone-100 py-6 px-6">
        <div className="max-w-7xl mx-auto flex justify-center gap-6">
          {[
            { label: "Instagram", icon: "IG" },
            { label: "Facebook", icon: "FB" },
            { label: "Twitter", icon: "TW" },
            { label: "LinkedIn", icon: "IN" },
            { label: "TikTok", icon: "TK" },
          ].map((social) => (
            <Link
              key={social.label}
              href="/"
              aria-label={social.label}
              className="w-9 h-9 rounded-full border border-stone-200 flex items-center
                         justify-center text-[10px] font-bold text-stone-400
                         hover:border-[#C41E3A] hover:text-[#C41E3A] transition-colors"
            >
              {social.icon}
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-[#8B0000] py-4 px-6">
        <p className="text-center text-[10px] text-white tracking-widest">
          Copyright 2026 © PUNDAK Nusantara
        </p>
      </div>
    </footer>
  );
}
