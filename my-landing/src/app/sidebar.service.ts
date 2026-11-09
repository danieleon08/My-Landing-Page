import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { distinctUntilChanged } from 'rxjs/operators';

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
  // distinctUntilChanged: el IntersectionObserver puede reportar el mismo
  // estado varias veces; solo propagamos cambios reales para no repetir
  // la transición ni la detección de cambios.
  active$ = this.activeSubject.asObservable().pipe(distinctUntilChanged());

  setActive(active: boolean) {
    this.activeSubject.next(active);
  }
}
