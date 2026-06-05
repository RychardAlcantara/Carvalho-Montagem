import {
  Phone,
  MapPin,
  Clock3,
  MessageCircle,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Empresa */}
          <div>
            <h3 className="text-3xl font-black text-[#c8a951]">
              Carvalho Montagem
            </h3>

            <p className="text-zinc-400 mt-4 leading-relaxed">
              Especialistas em montagem, desmontagem,
              instalação e manutenção de móveis residenciais
              e corporativos, oferecendo qualidade,
              pontualidade e acabamento profissional.
            </p>
          </div>

          {/* Serviços */}
          <div>
            <h4 className="text-white font-bold mb-5 uppercase tracking-wider">
              Serviços
            </h4>

            <ul className="space-y-3 text-zinc-400">
              <li>Montagem de Móveis</li>
              <li>Desmontagem</li>
              <li>Móveis Planejados</li>
              <li>Painéis e Suportes</li>
              <li>Manutenção e Reparos</li>
            </ul>
          </div>

          {/* Região */}
          <div>
            <h4 className="text-white font-bold mb-5 uppercase tracking-wider">
              Atendimento
            </h4>

            <div className="space-y-4 text-zinc-400">
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="text-[#c8a951] mt-1"
                />

                <div>
                  <p>Zona Sul de São Paulo</p>
                  <p>Grande ABC</p>
                  <p>Diadema</p>
                  <p>São Bernardo do Campo</p>
                  <p>Santo André</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-white font-bold mb-5 uppercase tracking-wider">
              Contato
            </h4>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-zinc-400">
                <Phone
                  size={18}
                  className="text-[#c8a951]"
                />
                <span>(11) 98031-6731</span>
              </div>

              <div className="flex items-center gap-3 text-zinc-400">
                <Clock3
                  size={18}
                  className="text-[#c8a951]"
                />
                <span>Segunda a Domingo</span>
              </div>

              <a
                href="https://wa.me/5511980316731"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  items-center
                  gap-2
                  mt-2
                  bg-[#25D366]
                  text-white
                  px-5
                  py-3
                  rounded-lg
                  font-semibold
                  hover:scale-105
                  transition
                "
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Linha divisória */}
        <div className="border-t border-zinc-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-500 text-sm">
              © {new Date().getFullYear()} Carvalho Montagem.
              Todos os direitos reservados.
            </p>

            <p className="text-zinc-600 text-sm">
              Atendimento rápido • Qualidade garantida •
              Mais de 20 anos de experiência
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}