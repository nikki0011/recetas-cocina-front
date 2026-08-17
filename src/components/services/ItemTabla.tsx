import { Link } from "react-router";
import type { Receta  } from "../../interfaces/recetas";
import Swal from "sweetalert2";
import { LuTrash2, LuPencil } from "react-icons/lu";
import { borrarRecetaApi } from "../../helpers/queries";


interface ItemTablaProps {
  receta: Receta;
  fila: number;
 setRecetas : React.Dispatch<React.SetStateAction<Receta[]>>
}


const ItemTabla = ({ receta, fila, setRecetas }: ItemTablaProps) => {
  const eliminarReceta = () => {
    Swal.fire({
      title: "¿Estás seguro?",
      text: "No se puede revertir este proceso",
      icon: "warning",
      background: "#18181b", // zinc-900
      color: "#f4f4f5", // zinc-100
      showCancelButton: true,
      confirmButtonColor: "#3b82f6", // blue-500
      cancelButtonColor: "#ef4444", // red-500
      confirmButtonText: "Sí, borrar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const respuesta = await borrarRecetaApi(receta._id);
        if (respuesta && respuesta.status === 200) {
          //actualizar la tabla de servicios
          setRecetas((preServicios)=> preServicios.filter((item)=> item._id !== receta._id))
          Swal.fire({
            title: "Eliminado",
            text: `El servicio fue eliminado correctamente`,
            icon: "success",
            background: "#18181b",
            color: "#f4f4f5",
            confirmButtonColor: "#3b82f6",
          });
        } else {
          Swal.fire({
            title: "Ocurrio un error",
            text: `La receta no pudo ser eliminada, intente nuevamente en unos instantes`,
            icon: "success",
            background: "#18181b",
            color: "#f4f4f5",
            confirmButtonColor: "#3b82f6",
          });
        }
      }
    });
  };
  return (
    <tr className="border-b border-zinc-800 hover:bg-zinc-900/50 transition-colors">
      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500 font-mono">
        {fila}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-200">
        {receta.nombre}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-400 font-mono">
        $50
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
        <div className="flex gap-3">
          <Link
            to={`/administrador/editar/${receta._id}`}
            className="text-amber-500 hover:text-amber-400 transition-colors flex items-center gap-1"
          >
            <LuPencil /> Editar
          </Link>
          <button className="text-red-500 hover:text-red-400 transition-colors flex items-center gap-1"
          onClick={eliminarReceta}>
            <LuTrash2 /> Borrar
          </button>
        </div>
      </td>
    </tr>
  );
};

export default ItemTabla;
