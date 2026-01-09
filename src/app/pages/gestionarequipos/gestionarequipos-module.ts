import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GestionarequiposRoutingModule } from './gestionarequipos-routing-module';
import { Gestionarequipos } from './gestionarequipos';


@NgModule({
  declarations: [
    Gestionarequipos
  ],
  imports: [
    CommonModule,
    GestionarequiposRoutingModule
  ]
})
export class GestionarequiposModule { }
