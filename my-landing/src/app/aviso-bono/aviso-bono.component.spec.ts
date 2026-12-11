import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';

import { AvisoBonoComponent } from './aviso-bono.component';

describe('AvisoBonoComponent', () => {
  let component: AvisoBonoComponent;
  let fixture: ComponentFixture<AvisoBonoComponent>;
  let elemento: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AvisoBonoComponent]
    });
    fixture = TestBed.createComponent(AvisoBonoComponent);
    component = fixture.componentInstance;
    elemento = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('abre el aviso del bono al cargar', () => {
    expect(elemento.querySelector('[role="dialog"]')).not.toBeNull();
  });

  it('cierra el aviso con su output y permite reabrirlo', fakeAsync(() => {
    elemento.querySelector<HTMLButtonElement>('.bono__cerrar')!.click();
    fixture.detectChanges();
    tick();
    expect(component.bonoAbierto).toBeFalse();
    expect(elemento.querySelector('[role="dialog"]')).toBeNull();

    elemento.querySelector<HTMLButtonElement>('.aviso-bono__abrir')!.click();
    fixture.detectChanges();
    expect(elemento.querySelector('[role="dialog"]')).not.toBeNull();
  }));
});
