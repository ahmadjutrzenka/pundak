type InfoItem = {
  icon: string;
  title: string;
  description: string;
};

const infoItems: InfoItem[] = [
  {
    icon: "✦",
    title: "Handcraft Lokal",
    description:
      "Semua produk dibuat oleh pengrajin lokal Indonesia dengan keahlian turun-temurun.",
  },
  {
    icon: "✦",
    title: "Bahan Pilihan",
    description:
      "Menggunakan kulit asli, kayu alami, dan material ramah lingkungan berkualitas tinggi.",
  },
  {
    icon: "✦",
    title: "Pengiriman Aman",
    description:
      "Setiap pesanan dikemas dengan teliti untuk memastikan produk tiba dalam kondisi sempurna.",
  },
];

export default function StoreInfo() {
  return (
    <section className="bg-stone-100 py-16 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
        {infoItems.map((item) => (
          <div key={item.title} className="flex flex-col items-center gap-3">
            <span className="text-2xl">{item.icon}</span>
            <h3 className="font-semibold text-stone-800">{item.title}</h3>
            <p className="text-sm text-stone-500 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
