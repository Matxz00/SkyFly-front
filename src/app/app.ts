import { Component, signal, HostListener, ChangeDetectionStrategy } from '@angular/core';
import { AuthService } from './services/auth.service'; // <-- Importar AuthService
import { Observable } from 'rxjs'; // Se mantiene si usas observables en otras partes

// Definición de las rutas de navegación
interface NavItem {
  label: string;
  route: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html', // Enlace al HTML
  styleUrls: ['./app.css'],  // Enlace al CSS
  standalone: false, // Usando la estructura tradicional solicitada
  changeDetection: ChangeDetectionStrategy.OnPush, 
})
export class App {
  
  // Observable del estado de login, usado en el HTML con async pipe
  isLoggedIn$: Observable<boolean>;

  // Inyectar el AuthService en el constructor
  constructor(private authService: AuthService) {
    // CORRECCIÓN: Inicializar la propiedad dentro del constructor
    this.isLoggedIn$ = this.authService.isLoggedIn$;
  }

  // Estado para controlar la visibilidad del menú móvil (uso de Signals moderno)
  isMenuOpen = signal(false);

  // Estado para controlar el cambio de estilo del navbar al hacer scroll
  headerScrolled = signal(false);

  // Definición de enlaces de navegación principales, ajustados a tus rutas
  navItems: NavItem[] = [
    { label: 'Inicio', route: 'home-web' },
    { label: 'Contacto', route: 'contacto' },
  ];

  // Rutas de autenticación
  authItems: NavItem[] = [
    { label: 'Login', route: 'login' },
    { label: 'Register', route: 'register' },
  ];

  /**
   * Alterna el estado de visibilidad del menú móvil.
   */
  toggleMenu() {
    this.isMenuOpen.update(value => !value);
  }

  /**
   * Cierra el menú móvil.
   */
  closeMenu() {
    this.isMenuOpen.set(false);
  }
  
  /**
   * Llama a la función de logout del servicio.
   */
  handleLogout() {
      this.authService.logout();
      this.closeMenu();
  }

  /**
   * Listener que se activa con el scroll de la ventana.
   */
  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (window.scrollY > 50) {
      this.headerScrolled.set(true);
    } else {
      this.headerScrolled.set(false);
    }
  }
}
