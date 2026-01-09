import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { catchError, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { User } from '../../../shared/models/user.interface';
import { error } from 'node:console';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  constructor(private http: HttpClient, 
              private router: Router, 
              private snackbar: MatSnackBar){
              
  }
              //El platform ID...          
  listarUsuarios(){
    return this.http.get<User[]>(`${ environment.BASE_URL}/user`,
      { headers: {"requireToken": "true"} }).pipe(catchError( (error) => this.handlerError(error))
    );
  }
  insertarUsuario(user:User) {
    return this.http.post<User>(`${ environment.BASE_URL}/user`, user,
      { headers : { "requireToken": "true"}}).pipe(catchError( (error) => this.handlerError(error))
    );
  }

  
  handlerError(error: any): Observable<never>{
      let errorMessage = 'Ocurrió un error';
      if (error) {
        errorMessage = `Este es un errror+${error.error.message}`;
      }
  
      this.snackbar.open(errorMessage, '', {
        duration: 5*1000,
        horizontalPosition: 'right',
        verticalPosition: 'top'
      })
  
      throw new Error(errorMessage)
  
  }
  //Agregammos el metodo que actualiza los datos existentes
  //http crea una peticion de tipo put y actualiza los datos existentes
  actualizarUsuario(user: User) {
    return this.http.put<User>(`${ environment.BASE_URL}/user/${user.id}`, user,
      {headers: {"requireToken": "true" }}).pipe(catchError( (error) => this.handlerError(error))
    );
   
  } 
  eliminarUsuario(user: User){
    return this.http.delete<User>(`${ environment.BASE_URL }/user/${user.id}`,
      {headers: {"requireToken" : "true"}}).pipe(catchError( (error) => this.handlerError (error))
    );
  }
}

//Agregar Interceptor
// ng g interceptor shared/interceptors/token
