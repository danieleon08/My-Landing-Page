import { Component, Input, Output, EventEmitter, HostListener, OnInit, OnDestroy } from '@angular/core';
import { Course } from '../cursos/cursos.component';

@Component({
  selector: 'app-detail-course',
  templateUrl: './detail-course.component.html',
  styleUrls: ['./detail-course.component.css']
})
export class DetailCourseComponent implements OnInit, OnDestroy {
  @Input() course!: Course;
  @Input() originX = 0; // centro X de la tarjeta de origen (coords de viewport)
  @Input() originY = 0; // centro Y de la tarjeta de origen (coords de viewport)
  @Output() close = new EventEmitter<void>();

  // Estado de la animación de apertura/cierre
  isOpen = false;
  private closing = false;
  // Transform inicial: el panel arranca encogido sobre la tarjeta pulsada
  startTransform = 'scale(0.12)';

  ngOnInit(): void {
    // Bloquear el scroll del fondo mientras la ventana está abierta
    document.body.style.overflow = 'hidden';

    // Desplazamiento desde el centro de la tarjeta hacia el centro del viewport
    const dx = this.originX - window.innerWidth / 2;
    const dy = this.originY - window.innerHeight / 2;
    this.startTransform = `translate(${dx}px, ${dy}px) scale(0.12)`;

    // Activar la transición en el siguiente frame para que se anime desde el origen
    requestAnimationFrame(() => requestAnimationFrame(() => (this.isOpen = true)));
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  // Cerrar con la tecla Escape
  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.onClose();
  }

  onClose(): void {
    if (this.closing) return;
    this.closing = true;
    // Reproduce la transición inversa antes de destruir el componente
    this.isOpen = false;
    setTimeout(() => this.close.emit(), 420);
  }

  // Cierra solo si se hace clic sobre el fondo borroso, no dentro de la tarjeta
  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }

  // Descarga el certificado como PDF (solo para los certificados locales .png).
  // Los certificados remotos (placeholders) mantienen la descarga/apertura como imagen.
  async downloadCertificate(event: Event): Promise<void> {
    const src = this.course.certificado;
    const isLocal = src.startsWith('/assets') || src.startsWith('assets');
    if (!isLocal) return; // deja que el <a> descargue/abra la imagen como hasta ahora

    event.preventDefault();

    try {
      // Cargar la imagen para conocer sus dimensiones reales
      const img = new Image();
      img.src = src;
      await img.decode();

      const w = img.naturalWidth;
      const h = img.naturalHeight;

      // Import dinámico para no cargar jsPDF en el bundle inicial
      const { jsPDF } = await import('jspdf');

      const pdf = new jsPDF({
        orientation: w >= h ? 'landscape' : 'portrait',
        unit: 'px',
        format: [w, h]
      });
      pdf.addImage(img, 'PNG', 0, 0, w, h);
      pdf.save(`${this.course.title} - Certificado.pdf`);
    } catch {
      // Fallback: si algo falla, abrir la imagen original
      window.open(src, '_blank');
    }
  }
}
