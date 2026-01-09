import { Injectable } from "@angular/core";
import { AbstractControl, EmailValidator } from "@angular/forms";
import { max } from "rxjs";

@Injectable ({providedIn : 'root'})
    export class BaseForm{

        constructor () {}

        getErrorMessage(form:AbstractControl | null ){
            let message = '';

            if (form) {
                
                const messages: any ={

                    required: 'Campo requerido',
                    email: 'Formato Inválido',
                    pattern: 'Formato Inválido',
                    minError: 'El Rango No es Correcto',
                    min: 'El Rango No es Correcto',
                    max: 'El Rango No es Correcto',
                    minlength: 'El Rango No es Correcto'
                }
                const { errors }= form;
                if (errors){
                    const errorKey = Object.keys(errors).find(Boolean);
                    if (errorKey) message = messages[errorKey];
                }
        
            }
            return message;

        }
    }
