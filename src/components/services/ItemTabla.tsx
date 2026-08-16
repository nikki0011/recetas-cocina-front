import { Link } from "react-router";
import type { Receta  } from "../../interfaces/recetas";
import Swal from "sweetalert2";
import { LuTrash2, LuPencil } from "react-icons/lu";


interface ItemTablaProps {
  receta: Receta;
  fila: number;
 setRecetas : React.Dispatch<React.SetStateAction<Receta[]>>
}


const ItemTabla = ({ receta, fila, setRecetas }: ItemTablaProps) => {
  return (
    <tr className="border-b border-zinc-800 hover:bg-zinc-900/50 transition-colors">
      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500 font-mono">
        1
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-200">
        nombreReceta
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-400 font-mono">
        $50
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
        <div className="flex gap-3">
          <a className="text-amber-500 hover:text-amber-400 transition-colors flex items-center gap-1">
            <i className="bi bi-pencil-square"></i> Editar
          </a>
          <button className="text-red-500 hover:text-red-400 transition-colors flex items-center gap-1">
            <i className="bi bi-trash"></i> Borrar
          </button>
        </div>
      </td>
    </tr>
  );
};

export default ItemTabla;
