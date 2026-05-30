const gallery = [
  ["🚪", "Guarda-Roupa"],
  ["🍳", "Cozinha Planejada"],
  ["📺", "Painel TV"],
  ["💼", "Escritório"],
  ["🛏️", "Quarto Completo"],
  ["🔩", "Reparos"],
];

export default function Gallery() {
  return (
    <section className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-6">
        <span className="text-[#c8a951] uppercase tracking-[4px] text-xs">
          Portfólio
        </span>

        <h2 className="
          text-4xl
          md:text-6xl
          font-black
          uppercase
          mt-4
          mb-12
          ">
          Trabalhos
          <br />
          Realizados
        </h2>

        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-4
          ">
          {gallery.map(([icon, title]) => (
            <div
              key={title}
              className="
              h-52
              md:h-64
              bg-gradient-to-br
              from-zinc-800
              to-zinc-950
              rounded-xl
              flex
              flex-col
              items-center
              justify-center
              "
            >
              <div className="text-4xl md:text-5xl mb-4">
                {icon}
              </div>

              <div className="uppercase tracking-wider text-zinc-300">
                {title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}