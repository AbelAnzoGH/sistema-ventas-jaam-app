import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatIcon } from "@angular/material/icon";
@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  imports: [MatIcon]
})
export class Footer implements OnInit, OnDestroy{
  currentYear: number;

  constructor(){
    this.currentYear = new Date().getFullYear();
    console.log(this.currentYear);
  } 

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
      console.log("Se esta destruyendo la vista");
  }
}
