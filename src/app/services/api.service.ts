import { Injectable } from '@angular/core';

/**
 * ApiService: Maneja la capa HTTP con FETCH real y el manejo de JWT.
 * Contiene la URL base de tu backend en Railway y la lógica para construir peticiones.
 */
// Asume que se inyecta a nivel global (@Injectable({ providedIn: 'root' }))
export class ApiService {
  // *** URL BASE DE TU BACKEND EN RAILWAY (MANDATORIA) ***
  private apiUrl = 'https://skyflyv2-production-b61b.up.railway.app/api'; 
  
  private getAuthToken(): string | null {
    // Recupera el token JWT del almacenamiento local
    return localStorage.getItem('jwt_token');
  }

  /**
   * Método central para realizar peticiones HTTP.
   * @param method GET, POST, PUT, DELETE
   * @param endpoint Ejemplo: 'auth/login', 'producto'
   * @param body Carga útil para POST/PUT
   * @param requiresAuth Si requiere enviar el token JWT en el header 'Authorization'.
   */
  async makeRequest(
    method: string,
    endpoint: string,
    body?: any,
    requiresAuth: boolean = false
  ): Promise<any> {
    const url = `${this.apiUrl}/${endpoint}`;
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    
    // Si la ruta está protegida, adjunta el token JWT
    if (requiresAuth) {
      const token = this.getAuthToken();
      if (!token) {
        // Rechaza la promesa si se requiere autenticación pero no hay token.
        return Promise.reject(new Error('Acceso no autorizado: Token JWT requerido.'));
      }
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      console.log(`[API CALL] ${method} ${url} | Auth: ${requiresAuth ? 'SI' : 'NO'}`);
      const response = await fetch(url, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
      });
      
      // Intentamos parsear JSON. Si falla (ej. respuesta vacía), usamos un objeto vacío.
      const data = await response.json().catch(() => ({})); 

      if (!response.ok) {
        // Extrae el mensaje de error del servidor.
        const errorMsg = data.msg || data.error || `Error ${response.status} en la API.`;
        throw new Error(errorMsg);
      }
      return data;
    } catch (error) {
        console.error(`[API ERROR] Fallo en ${url}:`, error);
        throw error;
    }
  }

  // Métodos wrapper para simplificar las llamadas en otros servicios
  get(endpoint: string, requiresAuth = false) { return this.makeRequest('GET', endpoint, undefined, requiresAuth); }
  post(endpoint: string, body: any, requiresAuth = false) { return this.makeRequest('POST', endpoint, body, requiresAuth); }
  put(endpoint: string, body: any, requiresAuth = true) { return this.makeRequest('PUT', endpoint, body, requiresAuth); }
  delete(endpoint: string, requiresAuth = true) { return this.makeRequest('DELETE', endpoint, undefined, requiresAuth); }
}
