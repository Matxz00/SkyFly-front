import { Injectable } from '@angular/core';
// Importamos tu servicio de API centralizado
import { ApiService } from './api.service'; 
import { Producto, ProductosResponse, ProductoResponse } from '../interfaces/producto.interface';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  
  // Usamos un patrón de Promesa/Async-Await, ya que tu ApiService usa `fetch`
  // y retorna una Promise<any>.

  constructor(private apiService: ApiService) { }

  /**
   * GET /api/producto
   * Obtiene la lista completa de productos disponibles.
   * @returns Promise<ProductosResponse> (que contiene Producto[])
   */
  async obtenerProductos(): Promise<ProductosResponse> {
    // La ruta es 'producto' y NO requiere autenticación (false)
    return this.apiService.get('producto', false); 
  }

  /**
   * GET /api/producto/:id
   * Obtiene los detalles de un producto específico por su ID.
   * @param id El _id del producto
   * @returns Promise<ProductoResponse> (que contiene Producto)
   */
  async obtenerProductoPorId(id: string): Promise<ProductoResponse> {
    // La ruta es 'producto/{id}' y NO requiere autenticación (false)
    return this.apiService.get(`producto/${id}`, false);
  }

  // Las funciones de administración (POST/PUT/DELETE) se adaptarían
  // usando: this.apiService.post('producto', body, true);
}