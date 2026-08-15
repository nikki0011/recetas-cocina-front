export interface Receta {
  _id: string;
  nombre: string;
  imagen: string;
  categoria: string;
  descripcion: string;
}

export type RecetaFormData = Omit<Receta, 'id'>;