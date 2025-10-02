import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router'; 
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule, CurrencyPipe, NgClass } from '@angular/common';

// Importación de Módulos de Servicios
import { ApiService } from './services/api.service';
import { AuthService } from './services/auth.service';
import { ProductService } from './services/product.service';
import { CartService } from './services/cart.service';

// IMPORTACIONES DE RUTAS Y COMPONENTES
// NOTA: Asumiendo que corregiste el typo del guión y que la ruta a TestServicePage es correcta.
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { LoginWebComponent } from './pages/login-web/login-web';
import { TwoFaVerificationComponent } from './pages/two-fa-verification/two-fa-verification';
import { RegisterWebComponent } from './pages/register/register';
import { AccountVerification } from './pages/account-verification/account-verification';
import { HomeWebComponent } from './pages/home-web/home-web';

@NgModule({
  declarations: [
    App,
    LoginWebComponent,
    TwoFaVerificationComponent,
    RegisterWebComponent,
    AccountVerification,
    HomeWebComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule, // Asumiendo que el archivo de rutas se llama app-routing-module.ts
    FormsModule,             
    ReactiveFormsModule,
    RouterModule,
    CommonModule
  ],
  providers: [
    ApiService,
    AuthService,
    ProductService,
    CartService,
  ],
  bootstrap: [App]
})
export class AppModule { }
