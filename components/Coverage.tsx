export default function Coverage() {
  return (
    <section className="py-24 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-[#c8a951] uppercase tracking-[4px] text-xs">
            Área de Atendimento
          </span>

          <h2 className="text-4xl md:text-6xl font-black uppercase mt-4 mb-6">
            Onde
            <br />
            Atendemos
          </h2>

          <p className="max-w-3xl mx-auto text-zinc-400 text-lg">
            Realizamos montagem de móveis, móveis planejados,
            manutenção e serviços residenciais em toda a
            Zona Sul de São Paulo, Grande ABC e Diadema,
            garantindo atendimento rápido, qualidade e
            compromisso com nossos clientes.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Regiões */}
          <div className="space-y-4">
            <div className="bg-zinc-800 rounded-xl p-6 border border-zinc-700">
              <h3 className="text-xl font-bold text-[#c8a951] mb-2">
                Zona Sul de São Paulo
              </h3>

              <p className="text-zinc-400">
                Santo Amaro, Campo Belo, Brooklin, Vila Mariana,
                Jabaquara, Morumbi, Socorro,
                Interlagos e regiões próximas.
              </p>
            </div>

            <div className="bg-zinc-800 rounded-xl p-6 border border-zinc-700">
              <h3 className="text-xl font-bold text-[#c8a951] mb-2">
                Grande ABC
              </h3>

              <p className="text-zinc-400">
                São Bernardo do Campo, Santo André,
                São Caetano do Sul.
              </p>
            </div>

            <div className="bg-zinc-800 rounded-xl p-6 border border-zinc-700">
              <h3 className="text-xl font-bold text-[#c8a951] mb-2">
                Diadema
              </h3>

              <p className="text-zinc-400">
                Atendimento em todos os bairros da cidade,
                com agilidade para montagens e reparos.
              </p>
            </div>
          </div>

          {/* Mapa */}
         <div className="overflow-hidden rounded-2xl border border-zinc-700 shadow-2xl">
  <iframe
    src="https://maps.google.com/maps?q=Diadema,Sao%20Bernardo%20do%20Campo,Santo%20Andre,Sao%20Caetano%20do%20Sul,Zona%20Sul%20Sao%20Paulo&z=10&output=embed"
    width="100%"
    height="500"
    loading="lazy"
    className="w-full"
  />
</div>
        </div>
      </div>
    </section>
  );
}