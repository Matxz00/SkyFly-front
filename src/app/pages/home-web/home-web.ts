import { Component, OnInit, AfterViewInit } from '@angular/core';
import { Observable } from 'rxjs'; // Importamos Observable
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service'; // <-- Nuevo: Importamos AuthService
import { Producto } from '../../interfaces/producto.interface';
import { Carrito } from '../../interfaces/carrito.interface';
import { gsap } from 'gsap'; 
import { ScrollTrigger } from 'gsap/ScrollTrigger'; 

gsap.registerPlugin(ScrollTrigger); 

@Component({
  selector: 'app-home-web', 
  templateUrl: './home-web.html',
  standalone: false,
  styleUrls: ['./home-web.css']
})
export class HomeWebComponent implements OnInit, AfterViewInit {

  productos: Producto[] = [];
  carrito: Carrito | null = null;
  errorCarga: string | null = null;
  
  // Ahora el estado de login es un Observable que usaremos en el HTML (con async pipe)
  isLoggedIn$: Observable<boolean>; 

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private authService: AuthService // <-- Inyectamos AuthService
  ) { 
    // Inicializamos el Observable de login
    this.isLoggedIn$ = this.authService.isLoggedIn$;
  }

  ngOnInit(): void {
    // 1. Cargar productos (siempre)
    this.cargarProductos();

    // 2. Suscribirse al estado de login para inicializar la lógica del carrito
    this.isLoggedIn$.subscribe(isLoggedIn => {
      if (isLoggedIn) {
        // Suscribirse al estado reactivo del carrito SOLO si está logueado
        this.cartService.carrito$.subscribe(cart => {
          this.carrito = cart;
        });
        this.cargarCarrito(); // Intentar cargar el carrito del backend
      } else {
        this.carrito = null; // Limpiar el carrito si no hay sesión
      }
    });
  }

  // ... (ngAfterViewInit y animateSections se mantienen iguales)
  
  ngAfterViewInit(): void {
    this.animateSections();
  }

  animateSections() {
    gsap.from('#historia', { opacity: 0, y: 50, duration: 1.2, ease: 'power3.out', delay: 0.3 });
    
    gsap.from('.product-card-item', {
        opacity: 0,
        y: 30,
        scale: 0.9,
        duration: 0.6,
        stagger: 0.1, 
        ease: 'back.out(1.7)',
        scrollTrigger: {
            trigger: '#catalogo',
            start: 'top 75%',
            toggleActions: 'play none none none'
        }
    });
  }

  cargarProductos() {
    this.productService.obtenerProductos()
      .then(res => {
        this.productos = res.productos.filter(p => p.activo);
      })
      .catch(error => {
        this.errorCarga = error.message || 'Error al cargar los productos.';
      });
  }

  cargarCarrito() {
    this.cartService.obtenerCarrito()
      .catch(error => {
        console.error('Error al cargar el carrito (posiblemente token expirado):', error.message);
      });
  }

  /**
   * Agrega un producto al carrito. Usa el valor actual de isLoggedIn.
   * Usamos .subscribe().unsubscribe() para obtener el valor sincrónico del Observable.
   */
  agregarAlCarrito(productoId: string) {
    let isLoggedIn = false;
    this.isLoggedIn$.subscribe(val => isLoggedIn = val).unsubscribe();

    if (!isLoggedIn) {
      alert('Debes iniciar sesión para agregar productos al carrito.');
      return;
    }
    
    this.cartService.agregarProducto(productoId, 1) 
      .then(res => {
        console.log(res.msg);
        alert(`¡${res.msg}! Carrito actualizado.`);
      })
      .catch(error => {
        alert(`Error al agregar: ${error.message}`);
        console.error(error);
      });
  }

  /**
   * Remueve un producto del carrito.
   */
  removerDelCarrito(productoId: string) {
    let isLoggedIn = false;
    this.isLoggedIn$.subscribe(val => isLoggedIn = val).unsubscribe();
    if (!isLoggedIn) return;

    this.cartService.removerProducto(productoId)
      .then(res => {
        console.log(res.msg);
        alert(`¡${res.msg}! Carrito actualizado.`);
      })
      .catch(error => {
        alert(`Error al remover: ${error.message}`);
        console.error(error);
      });
  }
}