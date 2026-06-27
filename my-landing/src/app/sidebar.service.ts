import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

/**
 * Estado compartido del sidebar lateral (efecto slide-in de escritorio).
 * El dueño del disparo es el componente Aboutme (lo activa/desactiva según
 * su visibilidad). App component lo escucha para hacer fade del header
 * superior y empujar el contenido a la derecha, manteniendo el efecto
 * sincronizado e idéntico al original.
 */
@Injectable({ providedIn: 'root' })
export class SidebarService {
  private activeSubject = new BehaviorSubject<boolean>(false);
  active$ = this.activeSubject.asObservable();

  setActive(active: boolean) {
    this.activeSubject.next(active);
  }
}
