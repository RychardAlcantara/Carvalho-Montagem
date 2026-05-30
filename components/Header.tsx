"use client";

import Image from "next/image";

export default function Header() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        
        <a
          href="#hero"
          className="flex items-center gap-3"
        >
          <Image
            src="/logo.png"
            alt="Carvalho Montagem"
            width={100}
            height={80}
            className="w-14 h-14 md:w-24 md:h-24 object-contain"
            priority
          />

          <div className="leading-tight">
            <span className="block text-sm md:text-xl font-bold">
              Carvalho
            </span>

            <span className="block text-[#c8a951] text-xs md:text-sm tracking-wider">
              MONTAGEM
            </span>
          </div>
        </a>

        <a
          href="https://wa.me/5511980316731"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#c8a951] text-black px-3 md:px-6 py-2 md:py-3 rounded-lg font-bold text-[10px] md:text-xs uppercase hover:scale-105 transition"
        >
          Orçamento
        </a>
      </div>
    </nav>
  );
}