import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Gestionarequipos } from './gestionarequipos';

const routes: Routes = [{ path: '', component: Gestionarequipos }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionarequiposRoutingModule { }
