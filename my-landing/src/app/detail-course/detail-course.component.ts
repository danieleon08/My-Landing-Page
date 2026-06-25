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
}
