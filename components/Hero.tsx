"use client";

import { Phone } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 py-2">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black/80 to-black" />

      <div className="
        absolute
        right-[-350px]
        md:right-[-200px]
        top-1/2
        -hidden
        w-[450px]
        h-[450px]
        md:w-[700px]
        md:h-[700px]
        rounded-full
        border
        border-[#c8a95120]
        animate-spin-slow
        "/>

      <div className="relative z-10 max-w-7xl mx-auto md:px-8 pt-32 md:pt-48 pb-28">
        <div className="inline-flex items-center gap-2 border border-[#c8a95155] bg-[#c8a95115] text-[#c8a951] rounded-full px-4 py-2 text-xs uppercase tracking-widest">
          ABC Paulista & Zona Sul SP
        </div>

        <h1 className="
          text-4xl
          sm:text-5xl
          md:text-7xl
          font-black
          uppercase
          mt-6
          leading-tight
          ">
          Montagem de Móveis com
          <span className="block text-[#c8a951]">
            Qualidade & Segurança
          </span>
        </h1>

        <p className="
          max-w-xl
          text-zinc-400
          mt-6
          text-base
          md:text-lg
          leading-relaxed
          ">
          Atendemos toda a região do ABC Paulista e Zona Sul de São Paulo
          com rapidez, profissionalismo e preço justo.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-10">
          <a
            href="https://wa.me/5511958765164"
            target="_blank"
            className="
            bg-[#c8a951]
            text-black
            px-6
            md:px-8
            py-4
            rounded
            font-bold
            uppercase
            text-center
            "
          >
            Solicitar Orçamento
          </a>

          <a
  href="tel:+5511958765164"
  className="
  border
  border-zinc-700
  px-6
  md:px-8
  py-4
  rounded
  flex
  items-center
  justify-center
  gap-2
  hover:border-[#c8a951]
  hover:text-[#c8a951]
  transition
  "
>
             <Phone size={18} />
  <span>(11) 95876-5164</span>
          </a>
        </div>
      </div>
    </div>
  );
}