import CardReceta from "../services/CardReceta";

const Inicio = () => {
  return (
    <section className="space-y-8 animate-fadeIn my-3">
      <div className="flex flex-col md:flex-row md:items-center border-b border-zinc-800 pb-5 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-orange-600 tracking-tight">
            Catálogo de <span className="text-orange-900">Recetas</span>
          </h1>
          <p className="text-red-700 mt-1 text-xl font-bold">
            Explorar recetas
          </p>
        </div>

        <div className="text-xl text-white-500 bg-zinc-900 px-3 py-1 rounded-full border border-zinc-800 self-start md:self-center ms-94 mt-20">
          Recetas Disponibles
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <CardReceta />
        <CardReceta />
        <CardReceta />
        <CardReceta />
      </div>
    </section>
  );
};

export default Inicio;
