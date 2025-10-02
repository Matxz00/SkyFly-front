import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ApiService } from './api.service';
// Asumo que estas interfaces están en esta ruta y contienen las definiciones correctas
import { AuthResponseStep1, AuthResponseFinal } from '../interfaces/auth.interface'; 
// NOTA: Se eliminó 'Usuario' de las importaciones ya que no se usa en este servicio simplificado.

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Estado reactivo que indica si el usuario tiene un token válido
  private isLoggedInSubject = new BehaviorSubject<boolean>(this.checkToken());
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  // El token que usas es 'jwt_token'
  private readonly TOKEN_KEY = 'jwt_token';

  constructor(private apiService: ApiService) {
    this.checkSessionOnLoad();
  }
  
  /**
   * Verifica si existe un JWT en localStorage.
   */
  private checkToken(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }
  
  /**
   * Se ejecuta al cargar la aplicación. Valida si el token existe.
   * Ya no intenta cargar el perfil, solo valida la existencia del token.
   */
  private async checkSessionOnLoad(): Promise<void> {
    if (this.checkToken()) {
      this.isLoggedInSubject.next(true);
      console.log('Token JWT encontrado. Sesión asumida como activa.');
    } else {
      this.isLoggedInSubject.next(false);
    }
  }

  /**
   * Guarda solo el token de sesión y actualiza el estado.
   */
  private setSession(token: string): void { 
    localStorage.setItem(this.TOKEN_KEY, token);
    this.isLoggedInSubject.next(true);
  }

  /**
   * Cierra la sesión y limpia el token.
   */
  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.isLoggedInSubject.next(false);
    console.log('Sesión cerrada.');
  }

  // =================================================================
  // 1. REGISTRO Y ACTIVACIÓN (Dos pasos)
  // =================================================================

  /**
   * POST /api/auth/register
   */
  async register(username: string, email: string, password: string): Promise<AuthResponseStep1> {
    const body = { username, email, password };
    return this.apiService.post('auth/register', body, false) as Promise<AuthResponseStep1>;
  }

  /**
   * POST /api/auth/verify-account
   */
  async verifyAccount(email: string, code: string): Promise<AuthResponseFinal> {
    const body = { email, code };
    const response = await this.apiService.post('auth/verify-account', body, false) as AuthResponseFinal;
    
    if (response.token) {
      this.setSession(response.token); 
    }
    return response;
  }
  
  // =================================================================
  // 2. LOGIN (Dos pasos: Login + 2FA)
  // =================================================================

  /**
   * POST /api/auth/login
   */
  async login(email: string, password: string): Promise<AuthResponseStep1> {
    const body = { email, password };
    return this.apiService.post('auth/login', body, false) as Promise<AuthResponseStep1>;
  }

  /**
   * POST /api/auth/verify-2fa
   */
  async verify2FA(email: string, code: string): Promise<AuthResponseFinal> {
    const body = { email, code };
    const response = await this.apiService.post('auth/verify-2fa', body, false) as AuthResponseFinal;
    
    if (response.token) {
      this.setSession(response.token); 
    }
    return response;
  }
  
  /**
   * POST /api/auth/request-2fa
   */
  async request2FA(email: string): Promise<{ msg: string }> {
    const body = { email };
    return this.apiService.post('auth/request-2fa', body, false) as Promise<{ msg: string }>;
  }

  // =================================================================
  // 3. RESTABLECIMIENTO DE CONTRASEÑA (Dos pasos)
  // =================================================================

  /**
   * POST /api/auth/forgot-password
   */
  async forgotPassword(email: string): Promise<{ msg: string }> {
    const body = { email };
    return this.apiService.post('auth/forgot-password', body, false) as Promise<{ msg: string }>;
  }

  /**
   * POST /api/auth/reset-password
   */
  async resetPassword(email: string, code: string, newPassword: string): Promise<{ msg: string }> {
    const body = { email, code, newPassword };
    return this.apiService.post('auth/reset-password', body, false) as Promise<{ msg: string }>;
  }
}