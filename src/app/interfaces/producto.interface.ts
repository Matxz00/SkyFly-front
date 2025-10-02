export interface Producto {
  _id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  activo: boolean;
  createdAt: string; // Tipo string para la fecha
  __v: number;
}

// Interfaz para la respuesta de obtener muchos productos
export interface ProductosResponse {
  productos: Producto[];
}

// Interfaz para la respuesta de obtener un solo producto
export interface ProductoResponse {
  producto: Producto;
}