const stories = [
  {
    image:
      "https://palanusantara.com/wp-content/uploads/2023/08/WhatsApp-Image-2026-04-15-at-11.41.44-600x600.jpeg",
    hashtag: "#UNSURMULA",
  },
  {
    image:
      "https://palanusantara.com/wp-content/uploads/2026/04/PALA-MAWA-LIPAT-B_1-600x600.jpg",
    hashtag: "#UNSURMULA",
  },
  {
    image:
      "https://palanusantara.com/wp-content/uploads/2025/04/LEATHER-BRUSH-1-600x600.jpg",
    hashtag: "#UNSURMULA",
  },
];

export default function Stories() {
  return (
    <section className="grid grid-cols-3 gap-0">
      {stories.map((story, i) => (
        <div
          key={i}
          className="relative aspect-[3/4] overflow-hidden group cursor-pointer"
        >
          <img
            src={story.image}
            alt={story.hashtag}
            className="w-full h-full object-cover group-hover:scale-105
                       transition-transform duration-700"
          />

          <div
            className="absolute inset-0 bg-black/20 group-hover:bg-black/40
                          transition-colors duration-300"
          />

          <span
            className="absolute bottom-5 left-5 text-white text-xs
                           tracking-widest uppercase font-medium"
          >
            {story.hashtag}
          </span>
        </div>
      ))}
    </section>
  );
}
