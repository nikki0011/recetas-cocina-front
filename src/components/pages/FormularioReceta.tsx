import { useForm, type SubmitHandler } from "react-hook-form";
import type { RecetaFormData } from "../../interfaces/recetas";
import Swal from "sweetalert2";
import { useNavigate, useParams } from "react-router";
import { useEffect } from "react";
import {
  buscarRecetaApi,
  crearRecetaApi,
  editarRecetaApi,
} from "../../helpers/queries";

interface FormularioRecetaProps {
  titulo: string;
}

const FormularioReceta = ({ titulo }: FormularioRecetaProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<RecetaFormData>();

  // traer el id de la ruta
  const { id } = useParams<{ id: string }>();
  const navegacion = useNavigate();

  useEffect(() => {
    obtenerReceta();
  }, []);

  const obtenerReceta = async () => {
    if (titulo.includes("Editar") && id && buscarRecetaApi) {
      const respuesta = await buscarRecetaApi(id);
      if (respuesta && respuesta.status === 200) {
        const recetaBuscada = await respuesta.json();
        if (recetaBuscada) {
          setValue("nombre", recetaBuscada.nombre);
          setValue("categoria", recetaBuscada.categoria);
          setValue("descripcion", recetaBuscada.descripcion);
          setValue("imagen", recetaBuscada.imagen);
          setValue("ingredientes", recetaBuscada.ingredientes);
        }
      }
    }
  };

  const onSubmit: SubmitHandler<RecetaFormData> = async (data, e) => {
    if (titulo.includes("Crear") && crearRecetaApi) {
  const respuesta = await crearRecetaApi(data);
      if (respuesta && respuesta.status === 201) {
      Swal.fire({
        title: "Receta creada",
        text: `La Receta '${data.nombre}' fue creada correctamente`,
        icon: "success",
        background: "#18181b",
        color: "#f4f4f5",
        confirmButtonColor: "#3b82f6",
      });
      } else {
        // aqui puedo verificar si el status es 400, si lo es puedo usar los mensajes enviados con errores de validacion
        Swal.fire({
          title: "Ocurrio un error",
          text: `La receta '${data.nombre}' no pudo ser creado`,
          icon: "success",
          background: "#18181b",
          color: "#f4f4f5",
          confirmButtonColor: "#3b82f6",
        });
      }
      if (e) {
        (e.target as HTMLFormElement).reset();
      }
    } else if (id) {
      const respuesta = await editarRecetaApi(id, data);
      if (respuesta && respuesta.status === 200) {
      Swal.fire({
        title: "Receta editada",
        text: `Ls receta '${data.nombre}' fue editada correctamente`,
        icon: "success",
        background: "#18181b",
        color: "#f4f4f5",
        confirmButtonColor: "#3b82f6",
      });
      navegacion("/administrador");
      }else{
         Swal.fire({
          title: "Ocurrio un error",
          text: `El servicio '${data.nombre}' no pudo ser editado`,
          icon: "error",
          background: "#18181b",
          color: "#f4f4f5",
          confirmButtonColor: "#3b82f6",
        });
    }
  }
  };

  // Clase utilitaria para inputs
  const inputClass = (hasError: boolean) => `
    w-full px-4 py-2.5 bg-zinc-950 border rounded-lg text-zinc-100 
    focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all
    ${hasError ? "border-red-500" : "border-zinc-700"}
  `;

  return (
    <section className="max-w-4xl mx-auto animate-fadeIn my-5">
      <div className="bg-orange-900 p-8 rounded-2xl border border-zinc-800 shadow-xl">
        <h1 className="text-3xl font-bold text-white mb-8 border-b border-zinc-800 pb-4">
          {titulo}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Nombre de la receta */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Nombre de Receta*
              </label>
              <input
                type="text"
                placeholder="Ej: Pollo a la bufanda"
                className={inputClass(!!errors.nombre)}
                {...register("nombre", {
                  required: "El nombre es obligatorio",
                  minLength: { value: 3, message: "Mínimo 3 caracteres" },
                  maxLength: { value: 100, message: "Máximo 100 caracteres" },
                })}
              />
              <p className="text-red-500 text-xs mt-1 italic">
                {errors.nombre?.message}
              </p>
            </div>

            {/* Categoría */}
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Categoría*
              </label>
              <select
                className={inputClass(!!errors.categoria)}
                {...register("categoria", {
                  required: "Seleccione una categoría",
                })}
              >
                <option value="" className="bg-zinc-900">
                  Seleccione una opción
                </option>
                <option value="desayuno" className="bg-zinc-900">
                  desayuno
                </option>
                <option value="almuerzo" className="bg-zinc-900">
                  almuerzo
                </option>
                <option value="merienda" className="bg-zinc-900">
                  merienda
                </option>
                <option value="cena" className="bg-zinc-900">
                  cena
                </option>
              </select>
              <p className="text-red-500 text-xs mt-1 italic">
                {errors.categoria?.message}
              </p>
            </div>

            {/* URL Imagen */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                URL de Imagen*
              </label>
              <input
                type="text"
                placeholder="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2cxLkIYNaqbuh6_aWnBdLka8vG18uQqdLAmtxqyXUZ9oB7hhk3sJG4HeN&s=10.jpg"
                className={inputClass(!!errors.imagen)}
                {...register("imagen", {
                  required: "La URL es obligatoria",
                  pattern: {
                    value: /\.(jpg|jpeg|png|webp|avif|svg)$/,
                    message:
                      "Debe ser una URL de imagen válida (jpg, png, webp, etc.)",
                  },
                })}
              />
              <p className="text-red-500 text-xs mt-1 italic">
                {errors.imagen?.message}
              </p>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Ingredientes*
              </label>
              <textarea
                rows={4}
                placeholder="Enumere los ingredientes detalladamente..."
                className={inputClass(!!errors.ingredientes)}
                {...register("ingredientes", {
                  required: "Los ingredientes son obligatorios",
                  minLength: { value: 5, message: "Mínimo 5 caracteres" },
                  maxLength: { value: 100, message: "Máximo 100 caracteres" },
                })}
              />
              <p className="text-red-500 text-xs mt-1 italic">
                {errors.ingredientes?.message}
              </p>
            </div>

            {/* Descripción */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Descripción*
              </label>
              <textarea
                rows={4}
                placeholder="Describa la receta detalladamente..."
                className={inputClass(!!errors.descripcion)}
                {...register("descripcion", {
                  required: "La descripción es obligatoria",
                  minLength: { value: 5, message: "Mínimo 5 caracteres" },
                  maxLength: { value: 250, message: "Máximo 250 caracteres" },
                })}
              />
              <p className="text-red-500 text-xs mt-1 italic">
                {errors.descripcion?.message}
              </p>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full md:w-auto px-8 py-3 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-lg transition-all active:scale-95 shadow-lg shadow-blue-900/20"
            >
              Guardar receta
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default FormularioReceta;
