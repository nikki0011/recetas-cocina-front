import { Link } from "react-router";
import ItemTabla from "../services/ItemTabla";
import { LuCirclePlus } from "react-icons/lu";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import type { Receta } from "../../interfaces/recetas";
import { listarRecetasApi } from "../../helpers/queries";

const Administrador = () => {
  const [recetas, setRecetas] = useState<Receta[]>([])

    useEffect(()=>{
    cargarRecetas()
  }, [])

    const cargarRecetas= async()=>{
      const respuestaReceta =  await listarRecetasApi()
      if(respuestaReceta && respuestaReceta.status === 200){
        const data = await respuestaReceta.json()
        setRecetas(data)
      }else{
         Swal.fire({
               title: "Ocurrio un error",
               text: `No se pueden mostrar las recetas en este momento`,
               icon: "success"
             });
      }
    }

  return (
    <section className="animate-fadeIn space-y-6">
      {/* Header de la sección */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-900/40 p-6 rounded-2xl border border-zinc-800">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Panel de Administración
          </h1>
          <p className="text-zinc-500 text-sm">
            Gestiona el catálogo de recetas disponibles.
          </p>
        </div>
        <Link
          to={"/administrador/crear"}
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-blue-900/20 active:scale-95 flex items-center gap-2"
        >
          <LuCirclePlus />
          Crear Receta
        </Link>
      </div>

      {/* Contenedor de la Tabla con Scroll Horizontal para móviles */}
      <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/20">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-zinc-900/60 border-b border-zinc-800">
              <th className="px-6 py-4 text-xs uppercase tracking-wider text-zinc-500 font-bold">
                #
              </th>
              <th className="px-6 py-4 text-xs uppercase tracking-wider text-zinc-500 font-bold">
                receta
              </th>
              <th className="px-6 py-4 text-xs uppercase tracking-wider text-zinc-500 font-bold text-center">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {recetas.length > 0 ? (
              recetas.map((receta, indice) => (
                <ItemTabla
                  key={receta._id}
                  receta={receta}
                  fila={indice + 1}
                  setRecetas={setRecetas}
                />
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="px-6 py-12 text-center text-zinc-500 italic"
                >
                  No hay recetas registradas para administrar.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Administrador;
