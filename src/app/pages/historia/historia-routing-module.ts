import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Historia } from './historia';

const routes: Routes = [{ path: '', component: Historia }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HistoriaRoutingModule { }
