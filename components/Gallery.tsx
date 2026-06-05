import Image from "next/image";

const gallery = [
  {
    image: "/portfolio/guarda-roupa.jpeg",
    title: "Guarda-Roupa",
  },
  {
    image: "/portfolio/cozinha.jpeg",
    title: "Cozinha Planejada",
  },
  {
    image: "/portfolio/painel-tv.jpeg",
    title: "Painel TV",
  },
  {
    image: "/portfolio/escritorio.jpeg",
    title: "Escritório",
  },
  {
    image: "/portfolio/quarto.jpeg",
    title: "Quarto Completo",
  },
  {
    image: "/portfolio/reparos.jpeg",
    title: "Reparos",
  },
];

export default function Gallery() {
  return (
    <section className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-6">
        <span className="text-[#c8a951] uppercase tracking-[4px] text-xs">
          Portfólio
        </span>

        <h2 className="text-4xl md:text-6xl font-black uppercase mt-4 mb-12">
          Trabalhos
          <br />
          Realizados
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-xl h-72"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition" />

              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-white font-bold text-xl uppercase">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}