import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { finalize } from 'rxjs/operators';
import { NgForm } from '@angular/forms'; // Necesario para usar ngModel

@Component({
  selector: 'app-login-web',
  templateUrl: './login-web.html',
  standalone: false,
  styleUrls: ['./login-web.css']
})
export class LoginWebComponent implements OnInit {

  // Paso 1: Variables de Login
  loginData = {
    email: '',
    password: ''
  };
  
  // Paso 2: Variables de Verificación
  verificationCode: string = '';
  
  // Estado de la Interfaz
  isLoading: boolean = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  // Control del flujo: 'login' | 'verify-2fa' | 'verify-activation'
  currentStep: 'login' | 'verify-2fa' | 'verify-activation' = 'login';
  
  // Guardar el email después del paso 1 para usarlo en el paso 2
  public userEmail: string = ''; 

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    const isLogged = localStorage.getItem('token');
    if (isLogged) {
        // Redirigir inmediatamente si existe un token en localStorage.
        this.router.navigate(['/home-web']);
    }
  }
  
  /**
   * Intenta iniciar sesión (Paso 1).
   * Determina si se necesita 2FA o Activación Inicial.
   */
  async handleLogin(form: NgForm) {
    if (form.invalid) {
      this.errorMessage = 'Por favor, introduce un email y contraseña válidos.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = null;
    this.successMessage = null;
    this.userEmail = this.loginData.email; // Guardamos el email para el paso 2

    try {
      const response = await this.authService.login(this.loginData.email, this.loginData.password);
      
      // La llamada fue exitosa (código 200/201), pero el backend decide el siguiente paso.
      
      if (response.twoFactor) {
        // La cuenta está activa, se requiere el código 2FA recurrente
        this.currentStep = 'verify-2fa';
        this.successMessage = response.msg; 
      } else if (response.pendingVerification) {
        // El usuario se registró pero su cuenta no está activa (twoFactorEnabled = false)
        this.currentStep = 'verify-activation';
        this.successMessage = response.msg; 
      } 

    } catch (error: any) {
      // Muestra el mensaje de error del backend (Credenciales inválidas, etc.)
      this.errorMessage = error.message || 'Error desconocido durante el inicio de sesión.';
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Intenta verificar el código 2FA o de Activación (Paso 2).
   */
  async handleVerification() {
    if (!this.verificationCode || this.verificationCode.length < 4) {
      this.errorMessage = 'El código de verificación debe tener al menos 4 dígitos.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = null;
    this.successMessage = null;
    let verificationPromise: Promise<{ msg: string; token: string }>;

    try {
      if (this.currentStep === 'verify-2fa') {
        // Usar la ruta de verificación recurrente (2FA)
        verificationPromise = this.authService.verify2FA(this.userEmail, this.verificationCode);
      } else if (this.currentStep === 'verify-activation') {
        // Usar la ruta de activación inicial
        verificationPromise = this.authService.verifyAccount(this.userEmail, this.verificationCode);
      } else {
        throw new Error('Estado de verificación inválido.');
      }

      await verificationPromise;
      
      // Si la promesa se resuelve, la autenticación fue exitosa.
      this.successMessage = 'Verificación exitosa. Redirigiendo...';
      setTimeout(() => this.router.navigate(['/home-web']), 1500);

    } catch (error: any) {
      this.errorMessage = error.message || 'Código incorrecto o expirado. Intenta de nuevo.';
      this.verificationCode = ''; // Limpiar el campo
    } finally {
      this.isLoading = false;
    }
  }
  
  /**
   * Envía una solicitud para reenviar el código de 2FA.
   */
  async requestNew2FACode() {
    this.isLoading = true;
    this.errorMessage = null;
    this.successMessage = null;

    try {
      // Reutilizamos el email guardado
      const response = await this.authService.request2FA(this.userEmail);
      this.successMessage = response.msg;
    } catch (error: any) {
      this.errorMessage = error.message || 'Error al solicitar nuevo código.';
    } finally {
      this.isLoading = false;
    }
  }

}