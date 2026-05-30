import {
  CookingPot,
  Tv,
  Briefcase,
  Package,
  Wrench,
  Settings,
} from "lucide-react";

const services = [
  {
    icon: Settings,
    title: "Montagem de Guarda-Roupas",
    desc: "Montagem completa de guarda-roupas.",
  },
  {
    icon: CookingPot,
    title: "Montagem de Cozinhas",
    desc: "Cozinhas planejadas e moduladas.",
  },
  {
    icon: Tv,
    title: "Montagem de Painéis",
    desc: "Painéis, racks e estantes.",
  },
  {
    icon: Briefcase,
    title: "Montagem de Escritórios",
    desc: "Mesas, cadeiras e mobiliário corporativo.",
  },
  {
    icon: Package,
    title: "Desmontagem para Mudanças",
    desc: "Desmontagem segura para transporte.",
  },
  {
    icon: Wrench,
    title: "Ajustes e Reparos",
    desc: "Ferragens, portas e gavetas.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#111111] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <span className="text-[#c8a951] uppercase tracking-[4px] text-xs">
          Especialidades
        </span>

        <h2 className="
          text-4xl
          md:text-6xl
          font-black
          uppercase
          mt-4
          ">
          Serviços
          <br />
          Completos
        </h2>

        <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-6
        mt-16
        ">
         {services.map((service) => {
          const Icon = service.icon;
          return (
            <div
  key={service.title}
  className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 hover:border-[#c8a951] hover:-translate-y-2 transition-all duration-300"
>
              <div className="mb-5">
                <Icon
                  size={48}
                  className="text-[#c8a951]"
                />
              </div>
              <h3 className="font-bold text-xl mb-3">
                {service.title}
              </h3>

              <p className="text-zinc-400">
                {service.desc}
              </p>

              <a
                href="https://wa.me/5511958765164"
                target="_blank"
                className="inline-block mt-5 text-[#c8a951]"
              >
                Solicitar →
              </a>
            </div>
            );
          })}
          
            
        </div>
      </div>
    </section>
  );
}