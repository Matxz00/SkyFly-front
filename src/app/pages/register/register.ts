import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register-web',
  standalone: false,
  templateUrl: './register.html',
  styleUrls: []
})
export class RegisterWebComponent implements OnInit {
   // Servicios inyectados
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  // Estados reactivos
  currentStep = signal<'register' | 'verify'>('register');
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);
  
  // Guardamos el email después del Paso 1 para usarlo en el Paso 2
  private userEmail: string = '';

  // Formularios
  registerForm!: FormGroup;
  verifyForm!: FormGroup;

  ngOnInit(): void {
    // Inicialización del formulario de registro (Paso 1)
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    // Inicialización del formulario de verificación (Paso 2)
    this.verifyForm = this.fb.group({
      code: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6), Validators.pattern('^[0-9]*$')]]
    });
  }

  /**
   * Maneja el envío del formulario de registro (Paso 1: POST /auth/register).
   */
  async handleRegisterSubmit(): Promise<void> {
    this.errorMessage.set(null);
    this.successMessage.set(null);
    if (this.registerForm.invalid) {
      this.errorMessage.set('Por favor, rellena todos los campos correctamente.');
      return;
    }

    this.isLoading.set(true);
    const { username, email, password } = this.registerForm.value;
    this.userEmail = email;

    try {
      const response = await this.authService.register(username, email, password);
      
      // El backend indica que la verificación es necesaria (pendingVerification: true)
      if (response.msg && response.uid) {
        this.successMessage.set(response.msg);
        this.currentStep.set('verify'); // Pasar al Paso 2
      } else {
        this.errorMessage.set(response.msg || 'Registro exitoso, pero ocurrió un error al avanzar al paso de verificación.');
      }
    } catch (error: any) {
      this.errorMessage.set(error.message || 'Error desconocido durante el registro.');
    } finally {
      this.isLoading.set(false);
    }
  }

  /**
   * Maneja el envío del formulario de verificación (Paso 2: POST /auth/verify-account).
   */
  async handleVerifySubmit(): Promise<void> {
    this.errorMessage.set(null);
    this.successMessage.set(null);
    if (this.verifyForm.invalid) {
      this.errorMessage.set('El código de 6 dígitos es obligatorio.');
      return;
    }

    this.isLoading.set(true);
    const { code } = this.verifyForm.value;

    try {
      const response = await this.authService.verifyAccount(this.userEmail, code);
      
      if (response.token) {
        this.successMessage.set('Cuenta activada y sesión iniciada. ¡Redirigiendo!');
        // Se asume que el token se ha guardado y el estado isLoggedIn$ ha cambiado
        setTimeout(() => this.router.navigate(['/home-web']), 1500); // Redirigir al inicio
      } else {
        this.errorMessage.set(response.msg || 'Error en la activación de la cuenta.');
      }
    } catch (error: any) {
      this.errorMessage.set(error.message || 'Código incorrecto o expirado.');
    } finally {
      this.isLoading.set(false);
    }
  }

  /**
   * Permite al usuario volver al formulario de registro si es necesario.
   */
  goBackToRegister(): void {
    this.currentStep.set('register');
    this.errorMessage.set(null);
    this.successMessage.set(null);
    this.registerForm.reset();
    this.verifyForm.reset();
  }
}
