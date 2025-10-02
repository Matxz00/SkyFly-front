import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { map, take } from 'rxjs/operators'; // Importamos operadores de RxJS

/**
 * AuthGuard: Protege rutas asegurando que el usuario esté autenticado (tenga un JWT válido).
 * Si no está autenticado, redirige a la página de login.
 * Usa un Observable para manejar el estado de autenticación de forma reactiva.
 */
export const authGuard: CanActivateFn = (route, state) => {
  // Inyectar el servicio de autenticación y el router
  const authService = inject(AuthService);
  const router = inject(Router);

  // 1. Usar el Observable isLogged$ del AuthService
  return authService.isLoggedIn$.pipe(
    // Tomamos el primer valor emitido y completamos el observable
    take(1),
    // 2. Mapeamos el valor para tomar la decisión
    map(isLoggedIn => {
      if (isLoggedIn) {
        console.log('[AuthGuard] Acceso permitido.');
        return true; // Acceso permitido
      } else {
        // 3. Si no está logueado, redirigir al login y negar el acceso
        console.log('[AuthGuard] Acceso denegado. Redirigiendo a Login.');
        router.navigate(['/login']);
        return false; // Acceso denegado
      }
    })
  );
};