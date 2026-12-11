import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BonoPockwebLiteComponent } from './bono-pockweb-lite.component';

describe('BonoPockwebLiteComponent', () => {
  let component: BonoPockwebLiteComponent;
  let fixture: ComponentFixture<BonoPockwebLiteComponent>;
  let elemento: HTMLElement;
  let cerrados: number;

  function crear(modo: 'modal' | 'inline' = 'modal'): void {
    fixture = TestBed.createComponent(BonoPockwebLiteComponent);
    component = fixture.componentInstance;
    component.modo = modo;
    elemento = fixture.nativeElement;
    cerrados = 0;
    component.cerrado.subscribe(() => cerrados++);
    fixture.detectChanges();
  }

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [BonoPockwebLiteComponent] });
  });

  afterEach(() => fixture.destroy());

  it('en modo modal es un diálogo accesible etiquetado por el título', () => {
    crear();
    const dialogo = elemento.querySelector('[role="dialog"]')!;
    const titulo = elemento.querySelector('h2')!;

    expect(dialogo.getAttribute('aria-modal')).toBe('true');
    expect(dialogo.getAttribute('aria-labelledby')).toBe(titulo.id);
    expect(titulo.textContent).toContain('te está esperando');
  });

  it('muestra los tres beneficios y para qué es válido el bono', () => {
    crear();
    expect(elemento.querySelectorAll('.bono__beneficio').length).toBe(3);
    const valor = elemento.querySelector('.bono__valor')!.textContent!;
    expect(valor).toContain('Válido para reclamar');
    expect(valor).toMatch(/Un PockWeb\s+Lite/);
  });

  it('abre los enlaces externos en una pestaña nueva de forma segura', () => {
    crear();
    const externos = elemento.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]');
    expect(externos.length).toBe(3);
    externos.forEach(a => expect(a.rel).toBe('noopener noreferrer'));
  });

  it('enlaza el usuario de Instagram y no muestra el teléfono', () => {
    crear();
    const instagram = elemento.querySelector<HTMLAnchorElement>('a[href="https://www.instagram.com/pocksite_/"]')!;
    expect(instagram.textContent).toContain('@pocksite_');
    expect(elemento.querySelector('a[href^="tel:"]')).toBeNull();
  });

  it('emite cerrado con el botón X', () => {
    crear();
    elemento.querySelector<HTMLButtonElement>('.bono__cerrar')!.click();
    expect(cerrados).toBe(1);
  });

  it('emite cerrado con la tecla Escape', () => {
    crear();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(cerrados).toBe(1);
  });

  it('emite cerrado al hacer clic en el fondo, pero no dentro de la tarjeta', () => {
    crear();
    elemento.querySelector<HTMLElement>('.bono__subtitulo')!.click();
    expect(cerrados).toBe(0);

    elemento.querySelector<HTMLElement>('.bono-fondo')!.click();
    expect(cerrados).toBe(1);
  });

  it('bloquea el scroll del body mientras el modal está abierto', () => {
    const previo = document.body.style.overflow;
    crear();
    expect(document.body.style.overflow).toBe('hidden');
    fixture.destroy();
    expect(document.body.style.overflow).toBe(previo);
  });

  it('en modo inline no es diálogo ni reacciona a Escape', () => {
    crear('inline');
    expect(elemento.querySelector('[role="dialog"]')).toBeNull();
    expect(elemento.querySelector('[role="region"]')).not.toBeNull();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(cerrados).toBe(0);
  });
});
