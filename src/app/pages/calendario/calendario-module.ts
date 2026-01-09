import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CalendarioRoutingModule } from './calendario-routing-module';
import { Calendario } from './calendario';


@NgModule({
  declarations: [
    Calendario
  ],
  imports: [
    CommonModule,
    CalendarioRoutingModule
  ]
})
export class CalendarioModule { }
