export default function ArticleSection() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="w-full aspect-video">
          <iframe
            src="https://www.youtube.com/embed/XhLh8OMjChU?si=gswgvDop_leWk0Bz"
            title="PALA Nusantara"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>

        <div className="flex flex-col gap-5">
          <span className="text-[10px] font-bold tracking-widest uppercase text-stone-400">
            New Article
          </span>

          <h2 className="text-4xl font-bold text-[#111111] uppercase">
            PAMALI
          </h2>

          <p className="text-sm text-stone-500 leading-relaxed">
            Kita sering denger kata pamali dari orang-orang atau mungkin Teman
            PALA pernah diingetin sama orang tuanya buat engga ngelakuin sesuatu
            dengan sebutan pamali. Misalkan kaya "hey jangan keluar lewat jam 6,
            pamali..." "nak kaki nya jangan ngelipet di angkat ke atas,
            pamali.." dan masih banyak pamali-pamali lainnya yang tersebar di
            Indonesia.
          </p>

          <p className="text-sm text-stone-500 leading-relaxed">
            Biar ga penasaran, yuk kita simak PALAZine Vol. 2 kali ini!
          </p>

          <button
            type="button"
            className="self-start bg-[#111111] text-white text-xs font-bold
                       tracking-widest uppercase px-8 py-3
                       hover:bg-[#C41E3A] transition-colors"
          >
            Read More
          </button>
        </div>
      </div>
    </section>
  );
}
