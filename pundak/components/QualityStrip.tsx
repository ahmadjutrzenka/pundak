type QualityItem = {
  icon: string;
  title: string;
  description: string;
};

const items: QualityItem[] = [
  {
    icon: "👍",
    title: "Good Quality",
    description: "Using best materials and production technique.",
  },
  {
    icon: "🛡️",
    title: "Guaranteed",
    description: "1.5 year warranty",
  },
  {
    icon: "💳",
    title: "Easy Transaction",
    description: "Easy and safe payment methods",
  },
  {
    icon: "💬",
    title: "Friendly Customer Service",
    description:
      "Contact us via WhatsApp chat operational hours (09.00–16.00 WIB)",
  },
];

export default function QualityStrip() {
  return (
    <section className="bg-[#F5F0EB] py-14 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
        {items.map((item) => (
          <div key={item.title} className="flex flex-col items-center gap-3">
            <span className="text-4xl">{item.icon}</span>
            <h3 className="text-sm font-bold text-[#111111]">{item.title}</h3>
            <p className="text-xs text-stone-500 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
