export default function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-800">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="
          grid
          grid-cols-1
          md:grid-cols-3
          gap-10
          text-center
          md:text-left
          ">

          <div>
            <h3 className="text-2xl font-bold text-yellow-500">
              Carvalho Montagem
            </h3>

            <p className="text-zinc-400 mt-4">
              Especialistas em montagem,
              desmontagem e instalação de móveis.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">
              Atendimento
            </h4>

            <p>ABC Paulista</p>
            <p>Zona Sul de São Paulo</p>
          </div>

          <div>
            <h4 className="font-bold mb-4">
              Contato
            </h4>

            <p>(11) 95876-5164</p>
            <p>Segunda a Domingo</p>
          </div>

        </div>

        <div className="border-t border-zinc-800 mt-10 pt-6 text-center text-zinc-500">
          © {new Date().getFullYear()} Carvalho Montagem.
        </div>
      </div>
    </footer>
  );
}