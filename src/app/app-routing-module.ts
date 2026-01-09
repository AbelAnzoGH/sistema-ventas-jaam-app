import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo:'home',
    pathMatch: 'full'
  },
  { 
    path: 'home',
     loadChildren: () => import('./pages/home/home-module').then(m => m.HomeModule) 
  },
  { path: 'login', loadChildren: () => import('./pages/auth/login/login-module').then(m => m.LoginModule) },
  { path: 'usuarios', loadChildren: () => import('./pages/usuarios/usuarios-module').then(m => m.UsuariosModule) },
  { path: 'equipos', loadChildren: () => import('./pages/equipos/equipos-module').then(m => m.EquiposModule) },
  { path: 'historia', loadChildren: () => import('./pages/historia/historia-module').then(m => m.HistoriaModule) },
  { path: 'contacto', loadChildren: () => import('./pages/contacto/contacto-module').then(m => m.ContactoModule) },
  { path: 'galeria', loadChildren: () => import('./pages/galeria/galeria-module').then(m => m.GaleriaModule) },
  { path: 'gestionarequipos', loadChildren: () => import('./pages/gestionarequipos/gestionarequipos-module').then(m => m.GestionarequiposModule) },
  { path: 'calendario', loadChildren: () => import('./pages/calendario/calendario-module').then(m => m.CalendarioModule) }
];

//ng generate module pages/auth/login -m=app --route login

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
