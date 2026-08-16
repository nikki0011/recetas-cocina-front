import { useEffect, useState } from "react";
import CardReceta from "../services/CardReceta";
import type { Receta } from "../../interfaces/recetas";
import Swal from "sweetalert2";
import { listarRecetasApi } from "../../helpers/queries";

const Inicio = () => {
    const [recetas, setRecetas] = useState<Receta[]>([]);

  useEffect(() => {
    cargarRecetas();
  }, []);

   const cargarRecetas = async () => {
    const respuestaReceta = await listarRecetasApi();
    if (respuestaReceta && respuestaReceta.status === 200) {
      const data = await respuestaReceta.json();
      setRecetas(data);
    } else {
      if (respuestaReceta && respuestaReceta.status === 200) {
        const data = await respuestaReceta.json();
        setRecetas(data);
      } else {
        Swal.fire({
          title: "Ocurrio un error",
          text: `No se puede mostrar las recetas en este momento`,
          icon: "success",
        });
      }
    }
  }
  return (
    <section className="space-y-8 animate-fadeIn my-3">
      <div className="flex flex-col md:flex-row md:items-center border-b border-zinc-800 pb-5 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-orange-600 tracking-tight">
            Catálogo de <span className="text-orange-900">Recetas</span>
          </h1>
          <p className="text-red-700 mt-1 text-xl font-bold">
            Explorar nuestras recetas
          </p>
        </div>

        <div className="text-xl text-white-500 bg-zinc-900 px-3 py-1 rounded-full border border-zinc-800 self-start md:self-center ms-94 mt-20">
          {recetas.length} Recetas Disponibles
        </div>
      </div>
      {recetas.length > 0 ? (
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {recetas.map((receta) => (
              <CardReceta key={receta._id} receta={receta} />
            ))}
      </div>
      ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-zinc-900/50 rounded-xl border border-dashed border-zinc-800">
            <i className="bi bi-search text-4xl text-zinc-700 mb-4"></i>
            <p className="text-zinc-500">
              No se encontraron recetas disponibles.
            </p>
          </div>
        )}
    </section>
  );
};

export default Inicio;
