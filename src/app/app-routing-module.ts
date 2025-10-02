import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginWebComponent } from './pages/login-web/login-web';
import { TwoFaVerificationComponent } from './pages/two-fa-verification/two-fa-verification';
import { RegisterWebComponent } from './pages/register/register';
import { HomeWebComponent } from './pages/home-web/home-web';




const routes: Routes = [
    // 1. Redireccionamiento inicial a la página de prueba
    { path: '', redirectTo: 'home-web', pathMatch: 'full' }, 
    
    // RUTAS DE AUTENTICACIÓN
    { path: 'login', component: LoginWebComponent },
    { path: 'register', component: RegisterWebComponent},
    { path: 'verificar-2fa', component: TwoFaVerificationComponent },

    // 2. Ruta del componente de Inicio
    { path: 'home-web', component: HomeWebComponent },


    
    // 4. Ruta para cualquier URL no definida (opcional, pero buena práctica)
    { path: '**', redirectTo: 'home-web' }, 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule {

 }