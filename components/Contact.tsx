import { Phone, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section className="py-24 bg-yellow-500 text-black">
      <div className="container mx-auto px-6 text-center">
        <h2 className="
          text-3xl
          md:text-5xl
          font-bold
          mb-6
          ">
          Solicite seu orçamento agora
        </h2>

        <p className="
          text-base
          md:text-xl
          mb-10
          ">
          Atendimento rápido via WhatsApp.
        </p>

        <a
          href="https://wa.me/5511980316731"
          target="_blank"
          className="inline-flex
            items-center
            justify-center
            gap-3
            bg-black
            text-white
            px-6
            md:px-10
            py-4
            md:py-5
            rounded-xl
            text-base
            md:text-lg
            font-semibold
            w-full
            sm:w-auto hover:scale-105 transition"
        >
          <MessageCircle />
          Falar no WhatsApp
        </a>

        <div className="mt-8 flex items-center justify-center gap-2">
          <Phone />
          (11) 98031-6731
        </div>
      </div>
    </section>
  );
}