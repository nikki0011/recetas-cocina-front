export interface Receta {
  id: string;
  nombreReceta: string;
  imagen: string;
  categoria: string;
  descripcion: string;
}

export type ServicioFormData = Omit<Receta, 'id'>;