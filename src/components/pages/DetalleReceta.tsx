import { useParams, useNavigate, Link } from "react-router";
import { useEffect, useState } from "react";
import type { Receta } from "../../interfaces/recetas";
import { buscarRecetaApi } from "../../helpers/queries";

const DetalleReceta = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [receta, setReceta] = useState<Receta | null>(null);
  // const [cargando, setCargando] = useState<boolean>(true);
  // Buscar el servicio por id

  useEffect(() => {
    obtenerReceta();
  }, []);

  const obtenerReceta = async () => {
    if (!id) return;
    try {
      // setCargando(true);
      const respuesta = await buscarRecetaApi(id);
      if (respuesta && respuesta.status === 200) {
        const data = await respuesta.json();
        setReceta(data);
      }
    } catch (error) {
      console.error("error al traer las recetas");
      navigate("/404", { replace: true });
    } 
    // finally {
    //   setCargando(false);
    // }
  };

  if (!receta) {
    return null;
  }

  return (
    <div className="max-w-xl mx-auto bg-orange-900 rounded-lg shadow-lg p-8 mt-8">
      <h2 className="text-3xl font-bold mb-4 text-center">
        {receta.nombre}
      </h2>
      <img
        src={receta.imagen}
        alt={receta.nombre}
        className="w-full h-64 object-cover rounded mb-4 border border-zinc-700"
      />
      <p className="text-lg mb-2">
        <span className="font-semibold">Categoría:</span> {receta.categoria.nombre}
      </p>
      <p className="mb-4">
        <span className="font-semibold">Descripción:</span>{" "}
        {receta.descripcion}
      </p>
      <p className="mb-4">
        <span className="font-semibold">Ingredientes:</span>{" "}
        {receta.ingredientes}
      </p>
      <Link
        to="/"
        className="bg-zinc-700 hover:bg-zinc-600 text-white px-4 py-2 rounded"
      >
        Volver
      </Link>
    </div>
  );
};

export default DetalleReceta;
