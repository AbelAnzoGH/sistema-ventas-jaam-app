import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Equipos } from './equipos';

const routes: Routes = [{ path: '', component: Equipos }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EquiposRoutingModule { }
