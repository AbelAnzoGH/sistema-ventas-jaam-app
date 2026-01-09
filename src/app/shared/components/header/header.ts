import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import { Subject, takeUntil } from 'rxjs';
import { AuthService } from '../../../pages/auth/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header implements OnInit {
  isLogged = false;
  data: any = {};
  menus: any[] =[]; // lista plana de botones de navegación
  private destroy$ = new Subject<any>();

  constructor(private router: Router,
              private authSvc: AuthService){
  }

  ngOnInit(): void {
    this.authSvc.isLogged$.pipe(takeUntil(this.destroy$))
      .subscribe((isLogged) => {
        this.isLogged = isLogged;
        this.obtenerInformacion();
      });
    }
  obtenerInformacion(){
    this.authSvc.tokenData$.pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        this.data = data;
        this.generarMenu();
      });
  }
  private generarMenu(){
    this.menus = [];
    if (this.data && this.data.role === 'admin'){
      // Para administrador mostramos botones directos (sin submenu)
      this.menus.push({ icon: 'group', nombre: 'Usuarios', ruta: '/usuarios' });
      this.menus.push({ icon: 'group_add', nombre: 'Gestionar Equipos', ruta: '/gestionarequipos'})
      this.menus.push({ icon: 'inventory', nombre: 'Productos', ruta: '/productos' });
    } else if (this.data && this.data.role === 'user'){
      // Ejemplo: rol usuario normal
      this.menus.push({ icon: 'home', nombre: 'Mi Perfil', ruta: '/profile' });
    }
  }
  onNavigate(){
    this.router.navigate(['/login']);
  }
  onNavigateUser(){
    this.router.navigate(['/usuarios']);
  }
  onLogout(){
    this.authSvc.logout();
  }
}
