import { Component, OnInit, signal } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { AuthService } from './pages/auth/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App implements OnInit{
  protected readonly title = signal('sistema-ventas-jaam-app');
  
  

  isLogged = false;
    data: any = {};
    menus: any[] =[];
    private destroy$ = new Subject<any>();
  constructor(private router: Router, private authSvc: AuthService){}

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
    this.menus=[];
    //if (this.data!.role == 'admin') esta es una version antigua
    if (this.data && this.data.role === 'admin'){
      var menu={
        nombre:'Administrador',
        submenu:[
          {
            icon: 'group',
                nombre:'Usuarios',
                ruta: '/usuarios'
          },
          {
            icon: 'inventory_"',
            nombre:'Productos',
                ruta: '/productos'
          }
        ]
      }
      var reportes={
        nombre:'Reportes',
        submenu:[
          {
            icon: 'group',
                nombre:'Usuarios',
                ruta: '/usuarios'
          },
          {
            icon: 'inventory_"',
            nombre:'Productos',
                ruta: '/productos'
          }
        ]
      }
      console.log("El Usuaruio es Administrador", this.menus)
      this.menus.push(menu);
      this.menus.push(reportes);
    } else if (this.data && this.data.role == 'ventas'){
      var menu={
        nombre:'Administrador',
        submenu:[
          {
            icon: 'group',
            nombre:'Usuarios',
            ruta: 'usuarios'
          },
          {
            icon: 'inventory_"',
            nombre:'Productos',
            ruta: '../'
          }
        ]
      }
      this.menus.push(menu)
    } else{

    }

  }
}
