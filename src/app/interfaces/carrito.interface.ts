export interface ItemCarrito {
  producto: string; // ID del producto (68da1d2aaa37760568f5f71c)
  nombre: string;
  precio: number;
  cantidad: number;
  _id?: string; // ID del ítem en el array, si Mongoose lo genera
}

export interface Carrito {
  _id: string;
  usuario: string; // ID del usuario (68da12aad3aee91206aef1b4)
  items: ItemCarrito[];
  total: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
}