"use client";

import { useState } from "react";

type FAQ = {
  question: string;
  answer: string;
};

const faqs: FAQ[] = [
  {
    question: "Where is the PALA Nusantara store?",
    answer:
      "PALA Nusantara berlokasi di Kaum Cipaganti 44/35A Bandung, 40161 Indonesia. Kami juga hadir di berbagai event dan pop-up store di seluruh Indonesia.",
  },
  {
    question: "How to care PALA Nusantara watches?",
    answer:
      "Hindari kontak langsung dengan air dan bahan kimia. Bersihkan dengan kain lembut dan simpan di tempat yang sejuk dan kering. Servis berkala dianjurkan setiap 2 tahun sekali.",
  },
  {
    question: "How to claim warranty?",
    answer:
      "Warranty dapat diklaim dengan menghubungi customer service kami di service@palanusantara.com atau WhatsApp +62-811-2074-435 dengan menyertakan bukti pembelian.",
  },
  {
    question: "Head Office operational hours",
    answer:
      "Head Office beroperasi Senin–Jumat pukul 09.00–16.00 WIB. Customer service via WhatsApp tersedia pada jam yang sama.",
  },
  {
    question: "When will my order be shipped?",
    answer:
      "Pesanan reguler diproses dalam 1–2 hari kerja. Produk preorder memiliki estimasi waktu produksi yang tertera di halaman produk masing-masing.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function handleToggle(index: number) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-[#111111] mb-12">
          FAQs
        </h2>

        <div className="flex flex-col">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-t border-stone-100 last:border-b"
            >
              <button
                type="button"
                onClick={() => handleToggle(index)}
                className="w-full flex items-center justify-between py-5 text-left
                           text-sm font-medium text-[#111111] hover:text-[#C41E3A]
                           transition-colors"
              >
                <span>{faq.question}</span>
                <span className="text-xl font-light flex-shrink-0 ml-4 text-stone-400">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <p className="text-sm text-stone-500 leading-relaxed pb-5">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
