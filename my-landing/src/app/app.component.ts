import { Component, ElementRef, HostListener, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, Router } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { SidebarService } from './sidebar.service';

/** Duración y curva del desplazamiento del contenido (las mismas que antes). */
const SHIFT_DURATION = 500;
const SHIFT_EASING = 'ease';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  showTopHeader: boolean = true;
  layoutConSidebar: boolean = false;
  isMobile: boolean = window.innerWidth <= 1024;
  sidebarOpen: boolean = false;

  @ViewChild('content', { static: true }) private contentRef!: ElementRef<HTMLElement>;

  /**
   * Muestra el marco del sitio (header, pestaña lateral, footer). Se activa al
   * resolver la primera navegación y se oculta en rutas con `data.soloContenido`
   * (p. ej. /aviso-bono), para no mostrarlo ni un instante en esas páginas.
   */
  mostrarMarco: boolean = false;

  private sidebarSub?: Subscription;
  private routerSub?: Subscription;
  private shiftAnimation?: Animation;

  constructor(private sidebarService: SidebarService, private router: Router) {}

  ngOnInit() {
    this.routerSub = this.router.events
      .pipe(filter(e => e instanceof NavigationEnd || e instanceof NavigationCancel || e instanceof NavigationError))
      .subscribe(() => {
        this.mostrarMarco = !this.esRutaSoloContenido();
      });

    // El componente Aboutme es el dueño del efecto dinámico: cuando el
    // sidebar lateral entra/sale, hacemos fade del header superior y empujamos
    // el contenido a la derecha.
    this.sidebarSub = this.sidebarService.active$.subscribe(active => {
      this.showTopHeader = !active;
      this.shiftContent(active);
    });
  }

  ngOnDestroy() {
    this.sidebarSub?.unsubscribe();
    this.routerSub?.unsubscribe();
    this.shiftAnimation?.cancel();
  }

  private esRutaSoloContenido(): boolean {
    let ruta = this.router.routerState.snapshot.root;
    while (ruta.firstChild) {
      ruta = ruta.firstChild;
    }
    return ruta.data['soloContenido'] === true;
  }

  /**
   * Empuja el contenido a la derecha (o lo devuelve) con la técnica FLIP.
   *
   * Antes se animaba `margin-left` con `transition: all`, lo que obligaba a
   * recalcular el layout de TODA la página (todas las secciones, re-wrap de
   * texto, el canvas WebGL de la portada...) en cada frame durante 0.5s.
   *
   * Ahora el layout final se aplica una sola vez y lo que se anima es un
   * desplazamiento `left` relativo, que el navegador resuelve sin volver a
   * maquetar los hijos. Visualmente es el mismo recorrido (misma distancia,
   * duración y curva). No se usa `transform` a propósito: crearía un nuevo
   * contexto para los elementos `position: fixed` del interior (sidebar,
   * botón de WhatsApp, chatbot) y se desplazarían con el contenido.
   */
  private shiftContent(active: boolean) {
    this.layoutConSidebar = active;
    const el = this.contentRef?.nativeElement;
    if (!el) return;

    // First: posición visual actual (incluye una animación en curso, para
    // que si el usuario sube/baja rápido la transición continúe sin saltos).
    const first = el.getBoundingClientRect().left;

    // Last: aplicamos el layout final de inmediato (la clase también queda
    // enlazada en la plantilla, así Angular la mantiene sincronizada).
    this.shiftAnimation?.cancel();
    el.classList.toggle('with-sidebar', active);
    const last = el.getBoundingClientRect().left;

    // Invert + Play
    const delta = first - last;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (Math.abs(delta) < 1 || reduceMotion || typeof el.animate !== 'function') return;

    this.shiftAnimation = el.animate(
      [{ left: `${delta}px` }, { left: '0px' }],
      { duration: SHIFT_DURATION, easing: SHIFT_EASING }
    );
  }

  @HostListener('window:resize', [])
  onResize() {
    this.isMobile = window.innerWidth <= 768;
    if (!this.isMobile) {
      this.sidebarOpen = false;
    }
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
