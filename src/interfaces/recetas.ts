interface Categoria{
  _id: string,
  nombre: string,
  descripcion: string
}

export interface Receta {
  _id: string;
  nombre: string;
  imagen: string;
  categoria: Categoria;
  descripcion: string;
}


export type RecetaFormData = Omit<Receta, 'id'>;
