import { CommonModule, DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Inject,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';

export type ModoBono = 'modal' | 'inline';

type IconoBeneficio = 'movil' | 'nfc' | 'whatsapp';

interface Beneficio {
  icono: IconoBeneficio;
  texto: string;
}

/** Fuentes de la identidad PockSite; se cargan solo cuando se usa el componente. */
const FUENTES_ID = 'pocksite-fuentes-bono';
const FUENTES_URL =
  'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Oswald:wght@700&display=swap';

const SELECTOR_ENFOCABLES = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

let siguienteId = 0;

/**
 * Aviso del bono de regalo para reclamar un plan PockWeb Lite.
 * Funciona como modal (por defecto) o como tarjeta incrustada (`modo="inline"`).
 */
@Component({
  selector: 'app-bono-pockweb-lite',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bono-pockweb-lite.component.html',
  styleUrls: ['./bono-pockweb-lite.component.scss'],
})
export class BonoPockwebLiteComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() modo: ModoBono = 'modal';
  /** Condiciones o vigencia del bono. Si está vacío no se muestra. */
  @Input() condiciones = '';

  @Output() readonly cerrado = new EventEmitter<void>();

  @ViewChild('tarjeta', { static: true }) private tarjetaRef!: ElementRef<HTMLElement>;

  readonly tituloId = `bono-pockweb-lite-titulo-${siguienteId++}`;

  readonly beneficios: readonly Beneficio[] = [
    { icono: 'movil', texto: 'Sitio adaptado a móvil' },
    { icono: 'nfc', texto: 'Tarjeta NFC incluida' },
    { icono: 'whatsapp', texto: 'Botón directo a WhatsApp' },
  ];

  private focoPrevio: HTMLElement | null = null;
  private overflowPrevio = '';
  private scrollBloqueado = false;

  constructor(@Inject(DOCUMENT) private readonly documento: Document) {}

  get esModal(): boolean {
    return this.modo === 'modal';
  }

  ngOnInit(): void {
    this.cargarFuentes();

    if (this.esModal) {
      const activo = this.documento.activeElement;
      this.focoPrevio = activo instanceof HTMLElement ? activo : null;

      const body = this.documento.body;
      this.overflowPrevio = body.style.overflow;
      body.style.overflow = 'hidden';
      this.scrollBloqueado = true;
    }
  }

  ngAfterViewInit(): void {
    if (this.esModal) {
      this.tarjetaRef.nativeElement.focus({ preventScroll: true });
    }
  }

  ngOnDestroy(): void {
    if (this.scrollBloqueado) {
      this.documento.body.style.overflow = this.overflowPrevio;
    }
    // Devuelve el foco al elemento que lo tenía antes de abrir el modal.
    if (this.focoPrevio && this.focoPrevio !== this.documento.body && this.focoPrevio.isConnected) {
      this.focoPrevio.focus();
    }
  }

  cerrar(): void {
    this.cerrado.emit();
  }

  /** Cierra solo si el clic fue en el fondo, no dentro de la tarjeta. */
  alClicFondo(evento: MouseEvent): void {
    if (this.esModal && evento.target === evento.currentTarget) {
      this.cerrar();
    }
  }

  @HostListener('document:keydown.escape')
  alPulsarEscape(): void {
    if (this.esModal) {
      this.cerrar();
    }
  }

  /** Mantiene el foco dentro del modal al navegar con Tab / Shift+Tab. */
  @HostListener('keydown', ['$event'])
  atraparFoco(evento: KeyboardEvent): void {
    if (!this.esModal || evento.key !== 'Tab') {
      return;
    }

    const enfocables = Array.from(
      this.tarjetaRef.nativeElement.querySelectorAll<HTMLElement>(SELECTOR_ENFOCABLES),
    );
    if (enfocables.length === 0) {
      evento.preventDefault();
      return;
    }

    const primero = enfocables[0];
    const ultimo = enfocables[enfocables.length - 1];
    const activo = this.documento.activeElement;

    if (evento.shiftKey && (activo === primero || activo === this.tarjetaRef.nativeElement)) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && activo === ultimo) {
      evento.preventDefault();
      primero.focus();
    }
  }

  private cargarFuentes(): void {
    if (this.documento.getElementById(FUENTES_ID)) {
      return;
    }
    const enlace = this.documento.createElement('link');
    enlace.id = FUENTES_ID;
    enlace.rel = 'stylesheet';
    enlace.href = FUENTES_URL;
    this.documento.head.appendChild(enlace);
  }
}
