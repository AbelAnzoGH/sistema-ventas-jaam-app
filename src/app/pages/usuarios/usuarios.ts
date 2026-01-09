//@AUTH ABEL ANZO
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { UsuarioDialog } from './components/usuario-dialog/usuario-dialog';
import { UsuarioService } from './services/usuario.service';
import { User } from '../../shared/models/user.interface';
import Swal from 'sweetalert2';
import { title } from 'node:process';
import { error } from 'node:console';



@Component({
  selector: 'app-usuarios',
  standalone: false,
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.scss'
})
export class Usuarios implements OnInit {

  constructor(private dialog: MatDialog,
              private usuarioSvc: UsuarioService,
              private cdr: ChangeDetectorRef){
  }

  usuarios: User[] = [
  ]

  ngOnInit(): void {
   this.listar();
  }

  listar(){
    this.usuarioSvc.listarUsuarios().subscribe((usuarios) => {
      this.usuarios = usuarios;
      this.cdr.detectChanges();
      //console.log(usuarios);
    });
  }  

  //Función que abre el dialogo usuaris
  onOpenModal(usuario: any ={}){
    const dialogRef = this.dialog.open(UsuarioDialog, {
      width: '80%',
      data: {
        usuario 
      }
    });

    dialogRef.afterClosed().subscribe( (result) => {
      console.log(`se cerro el modal: ${result}`)
      if (result) {
        this.listar();
        Swal.fire({
          title: ' ',
          text: 'Los datos se guardaron Correctamente',
          icon: 'success',
          confirmButtonText: 'OK'
        })

      }
    });

  }
  //Creamos el nuevo metodo para eliminar
  onEliminar (usuario: User){
    //Mostramos una ventana emergentte que permita preguntar si esta seguro de eliminar
    Swal.fire({
      title: '¿Estás seguro?',
      text: `¿Deseas elimianr a ${usuario.username}`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Si, Eliminar'
    }).then((result) =>{
      //Revisamos cual  fue la eleccion, sise confirma la eliminacion entonces llamamos al meto eliminarUsuario
      if (result.isConfirmed){
        this.usuarioSvc.eliminarUsuario(usuario).subscribe(() => {

          //En seguida actualizamos la tabla
          this.usuarioSvc.listarUsuarios().subscribe((usuarios) =>{
            this.usuarios =usuarios;
            this.cdr.detectChanges();
            Swal.fire({
              title: 'Eliminado',
              text: 'El usuario ha sido eliminado correctamente',
              icon: 'success',
              confirmButtonText: 'OK'
            });

          })
        }, (error) => {
          console.log('Error al Eliminar', error);
        })
      }
    });
  }
}
