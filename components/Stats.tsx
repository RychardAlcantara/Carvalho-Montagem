"use client";

import { useEffect, useState } from "react";

function Count({ target }: { target: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;

    const timer = setInterval(() => {
      current += Math.ceil(target / 40);

      if (current >= target) {
        current = target;
        clearInterval(timer);
      }

      setCount(current);
    }, 40);

    return () => clearInterval(timer);
  }, [target]);

  return <>{count}</>;
}

export default function Stats() {
   return (
    <section className="bg-zinc-800 border-y border-zinc-700 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="
          grid
          grid-cols-2
          lg:grid-cols-4
          gap-px
          bg-zinc-700
          ">
          {[
            ["Projetos Concluídos", 500, "+"],
            ["Anos de Experiência", 5, " anos"],
            ["Avaliações 5 Estrelas", 98, "%"],
            ["Região Atendida", 4, " cidades"],
          ].map(([label, value, suffix]) => (
            <div
              key={label}
              className="bg-zinc-800 p-6 md:p-10 text-center hover:bg-zinc-900 transition"
            >
              <div className="
                text-4xl
                md:text-6xl
                font-bold
                text-[#c8a951]
                ">
                <Count target={Number(value)} />
                <span className="text-3xl">{suffix}</span>
              </div>

              <div className="mt-2 uppercase tracking-[3px] text-xs text-zinc-500">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}