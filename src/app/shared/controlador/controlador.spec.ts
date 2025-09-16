import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Controlador } from './controlador';

describe('Controlador', () => {
  let component: Controlador;
  let fixture: ComponentFixture<Controlador>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Controlador]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Controlador);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
