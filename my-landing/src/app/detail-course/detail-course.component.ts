import { Component, Input, Output, EventEmitter, HostListener, OnInit, OnDestroy } from '@angular/core';
import { Course } from '../cursos/cursos.component';

@Component({
  selector: 'app-detail-course',
  templateUrl: './detail-course.component.html',
  styleUrls: ['./detail-course.component.css']
})
export class DetailCourseComponent implements OnInit, OnDestroy {
  @Input() course!: Course;
  @Output() close = new EventEmitter<void>();

  ngOnInit(): void {
    // Bloquear el scroll del fondo mientras la ventana está abierta
    document.body.style.overflow = 'hidden';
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
    this.close.emit();
  }

  // Cierra solo si se hace clic sobre el fondo borroso, no dentro de la tarjeta
  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }
}
