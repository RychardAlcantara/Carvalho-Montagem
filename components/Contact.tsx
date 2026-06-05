import { Phone, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-5xl mx-auto px-6">
        <div
          className="
          relative
          overflow-hidden
          rounded-3xl
          bg-gradient-to-br
          from-[#c8a951]
          via-[#d4b35d]
          to-[#b38d3d]
          p-10
          md:p-16
          text-center
          shadow-2xl
          "
        >
          {/* Efeito decorativo */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-black/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <span className="uppercase tracking-[4px] text-sm font-semibold">
              Fale Conosco
            </span>

            <h2
              className="
              text-4xl
              md:text-6xl
              font-black
              uppercase
              mt-4
              "
            >
              Solicite Seu
              <br />
              Orçamento
            </h2>

            <p
              className="
              mt-6
              text-lg
              md:text-xl
              max-w-2xl
              mx-auto
              "
            >
              Entre em contato agora mesmo e receba um
              orçamento rápido para montagem de móveis,
              móveis planejados, manutenção e serviços
              residenciais.
            </p>

            <div
              className="
              flex
              flex-col
              sm:flex-row
              justify-center
              gap-4
              mt-10
              "
            >
              <a
                href="https://wa.me/5511980316731"
                target="_blank"
                rel="noopener noreferrer"
                className="
                inline-flex
                items-center
                justify-center
                gap-3
                bg-black
                text-white
                px-8
                py-5
                rounded-xl
                font-semibold
                hover:scale-105
                transition
                "
              >
                <MessageCircle size={22} />
                Chamar no WhatsApp
              </a>

              <a
                href="tel:+5511980316731"
                className="
                inline-flex
                items-center
                justify-center
                gap-3
                bg-white
                text-black
                px-8
                py-5
                rounded-xl
                font-semibold
                hover:scale-105
                transition
                "
              >
                <Phone size={22} />
                Ligar Agora
              </a>
            </div>

            <div className="mt-8">
              <p className="text-sm opacity-80">
                Atendimento rápido via WhatsApp
              </p>

              <p className="text-2xl font-bold mt-2">
                (11) 98031-6731
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}