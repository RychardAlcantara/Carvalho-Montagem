const testimonials = [
  {
    name: "Maria Fernanda",
    city: "Santo André",
    text: "Excelente profissional. Serviço impecável.",
  },
  {
    name: "Ricardo Oliveira",
    city: "São Bernardo",
    text: "Pontual e muito cuidadoso.",
  },
  {
    name: "Ana Paula",
    city: "Diadema",
    text: "Montou toda minha cozinha em um dia.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#111111] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="
          text-4xl
          md:text-6xl
          font-black
          uppercase
          mb-16
          text-center
          ">
          Avaliações
        </h2>

        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-6
          ">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-zinc-900 p-8 rounded-lg border border-zinc-800"
            >
              <div className="text-[#c8a951] text-xl mb-3">
                ★★★★★
              </div>

              <p className="text-zinc-400 italic">
                {item.text}
              </p>

              <div className="mt-6">
                <div className="font-bold">
                  {item.name}
                </div>

                <div className="text-sm text-zinc-500">
                  {item.city}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}