import { Injectable, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LoginRoutingModule } from './login-routing-module';
import { Login } from './login';
import { MatCard } from '@angular/material/card';
import { MaterialModule } from '../../../material.modules';
import { ReactiveFormsModule } from '@angular/forms';
import { BaseForm } from '../../../shared/utils/base-form';

@NgModule({
  declarations: [
    Login
  ],
  imports: [
    CommonModule,
    LoginRoutingModule,
    MaterialModule,
    ReactiveFormsModule
  ]
})
export class LoginModule { }
