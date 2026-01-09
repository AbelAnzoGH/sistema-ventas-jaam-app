//@AUTH ABEL ANZO
import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { BaseForm } from '../../../shared/utils/base-form';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
//Esra es la clase Login 
export class Login {
  hide = true;

  
  loginForm = this.fb.group({
    username:['', [Validators.required]], // '' hace referencia al valor pro defecto, [] Hace referencia a las validadciones, sona rreglos porque puede haber más de una
    password:['', [Validators.required, Validators.minLength(3)]]
  })
  //Este constructor  del grupo
  constructor(private fb: FormBuilder, 
            public baseForm : BaseForm,
            private authSvc : AuthService,
            private router: Router,
            private loader: NgxUiLoaderService ){ }

  onSubmit(){
    this.loader.start();
    const { username, password } = this.loginForm.getRawValue();

    this.authSvc.login(username!, password!).subscribe()
	  //console.log(this.loginForm.getRawValue());


  }
}
