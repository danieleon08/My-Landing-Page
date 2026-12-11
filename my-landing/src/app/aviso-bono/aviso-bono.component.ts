import { NgIf } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { BonoPockwebLiteComponent } from './bono-pockweb-lite/bono-pockweb-lite.component';

/**
 * Página /aviso-bono: abre el aviso del bono PockWeb Lite al cargar y
 * permite volver a abrirlo después de cerrarlo.
 */
@Component({
  selector: 'app-aviso-bono',
  standalone: true,
  imports: [NgIf, BonoPockwebLiteComponent],
  templateUrl: './aviso-bono.component.html',
  styleUrls: ['./aviso-bono.component.css']
})
export class AvisoBonoComponent {
  bonoAbierto = true;

  @ViewChild('botonAbrir', { static: true }) private botonAbrir!: ElementRef<HTMLButtonElement>;

  abrirBono(): void {
    this.bonoAbierto = true;
  }

  cerrarBono(): void {
    this.bonoAbierto = false;
    // Al cerrar el aviso que se abrió al cargar, el foco pasa al botón para reabrirlo.
    setTimeout(() => this.botonAbrir.nativeElement.focus());
  }
}
