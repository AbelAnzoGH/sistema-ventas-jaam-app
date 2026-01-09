import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HistoriaRoutingModule } from './historia-routing-module';
import { Historia } from './historia';
import { Footer } from "../../shared/components/footer/footer";


@NgModule({
  declarations: [
    Historia
  ],
  imports: [
    CommonModule,
    HistoriaRoutingModule,
    Footer
]
})
export class HistoriaModule { }
