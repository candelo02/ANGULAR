import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TareasServicioComponent } from './tareas-servicio.component';

describe('TareasServicioComponent', () => {
  let component: TareasServicioComponent;
  let fixture: ComponentFixture<TareasServicioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TareasServicioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TareasServicioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
