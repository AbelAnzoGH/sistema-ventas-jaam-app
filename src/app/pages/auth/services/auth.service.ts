import { HttpClient } from '@angular/common/http';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BehaviorSubject, catchError, map, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { JwtHelperService } from '@auth0/angular-jwt';
import { isPlatformBrowser } from '@angular/common';

const helper = new JwtHelperService();
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private token = new BehaviorSubject<string>("");
  //payload es la informacion que lleva el token
  private tokenData = new BehaviorSubject<any>({});
  private isLogged = new BehaviorSubject<boolean>(false)
  //Behavior Subjet es una clase de la librerias
  constructor(private http: HttpClient, 
              private router: Router, 
              private snackbar: MatSnackBar,
              //El platform ID...
              @Inject(PLATFORM_ID) private platformId : any ){
              this.checkToken();  
       }
  get token$(): Observable<string>{
    return this.token.asObservable();
  }
  get tokenData$(): Observable<any>{
    return this.tokenData.asObservable();
  }
  get isLogged$(): Observable<boolean>{
    return this.isLogged.asObservable();
  }
  get tokenValue (){
    return this.token.getValue();
  }

  //Observable cuando lo mandana allamar y surge un efecto este automaticamente aplique cambios
  login(username: string, password: string) {
    const data ={
      "username" : username,
      "password" : password
    }
    return this.http.post(`${ environment.BASE_URL}/auth`, data)  

      .pipe(map( ( data: any) =>{
        
        if (data.token){
          //Guarda el token de la sesion
          this.saveLocalStorage(data.token);
          //Avisa un cambio en la variable toquen
          this.token.next(data.token);
          //Avisa un cambio en la variable isLogged
          this.isLogged.next(true);
          //FIXME: Llamar el método checkToken para decodificar el token y obtener su payload
          this.checkToken();

          //Instalar dependencias
          //npm install @auth0/angular-jwt
          this.router.navigate(['home']);
        }
        return data;
      }),
      catchError( (error) => this.handlerError(error)));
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
  //5 NOVIEMBRE 2025
  //Creamos nuevos metodos
  saveLocalStorage (token: string){
    sessionStorage.setItem("jwt-jaam", token); //jwt es el nombre ID que recibe el token creado
  }
  checkToken(){
    if (isPlatformBrowser(this.platformId)){
      const token = sessionStorage.getItem("jwt-jaam");
      if(token){
        const isExpired = helper.isTokenExpired(token);
        if (isExpired){
          this.logout();
        } else {
          this.token.next(token);
          const {iat, exp, ...payload} = helper.decodeToken(token);
          this.tokenData.next(payload);
          this.isLogged.next(true);
        }
      }else {
        this.logout();
      }
    }
  }

  //Metodo para cerrar sesion lo que hace es borrar el token
  logout(){
    sessionStorage.removeItem("jwt-jaam");
    this.isLogged.next (false);
    this.token.next("");
    this.tokenData.next(null);

    this.router.navigate(['/login']);
  }
  
}
