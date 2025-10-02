import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs'; // Mantenemos BehaviorSubject para el estado
import { ApiService } from './api.service';
import { Carrito } from '../interfaces/carrito.interface';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  // Usaremos BehaviorSubject para que el carrito esté disponible en toda la app de forma reactiva
  private carritoSubject = new BehaviorSubject<Carrito | null>(null);
  public carrito$ = this.carritoSubject.asObservable();

  constructor(private apiService: ApiService) { }

  /**
   * Asigna un nuevo valor al carrito y lo emite a todos los suscriptores.
   * @param carrito El objeto Carrito.
   */
  private updateCarritoState(carrito: Carrito) {
      this.carritoSubject.next(carrito);
  }

  // --- Endpoints del Carrito (Todos requieren Auth = true) ---

  /**
   * GET /api/carrito
   * Obtiene el carrito del usuario logueado.
   */
  async obtenerCarrito(): Promise<Carrito> {
    // La ruta es 'carrito' y SÍ requiere autenticación (true)
    const response = await this.apiService.get('carrito', true);
    
    // Asumimos que el backend devuelve directamente el objeto Carrito
    this.updateCarritoState(response); 
    return response;
  }

  /**
   * POST /api/carrito/agregar
   * Agrega un producto al carrito o actualiza su cantidad.
   * @param productoId ID del producto
   * @param cantidad Cantidad a agregar (se suma a la actual)
   */
  async agregarProducto(productoId: string, cantidad: number): Promise<{ msg: string; carrito: Carrito }> {
    const body = { productoId, cantidad };
    
    // La ruta es 'carrito/agregar' y SÍ requiere autenticación (true)
    const response = await this.apiService.post('carrito/agregar', body, true);
    
    // El backend retorna { msg, carrito: Carrito }
    this.updateCarritoState(response.carrito); 
    return response;
  }

  /**
   * DELETE /api/carrito/remover/:productoId
   * Remueve completamente un producto del carrito.
   * @param productoId ID del producto a remover
   */
  async removerProducto(productoId: string): Promise<{ msg: string; carrito: Carrito }> {
    // La ruta es 'carrito/remover/{productoId}' y SÍ requiere autenticación (true)
    const response = await this.apiService.delete(`carrito/remover/${productoId}`, true);
    
    // El backend retorna { msg, carrito: Carrito }
    this.updateCarritoState(response.carrito); 
    return response;
  }
}