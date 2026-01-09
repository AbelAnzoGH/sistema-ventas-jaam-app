import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Gestionarequipos } from './gestionarequipos';

describe('Gestionarequipos', () => {
  let component: Gestionarequipos;
  let fixture: ComponentFixture<Gestionarequipos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Gestionarequipos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Gestionarequipos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
