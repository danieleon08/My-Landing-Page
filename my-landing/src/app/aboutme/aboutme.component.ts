import { Component, ElementRef, OnInit, OnDestroy, AfterViewInit, ViewChild, Renderer2, HostListener } from '@angular/core';
import { SidebarService } from '../sidebar.service';

@Component({
  selector: 'app-aboutme',
  templateUrl: './aboutme.component.html',
  styleUrls: ['./aboutme.component.css']
})
export class AboutmeComponent implements OnInit, AfterViewInit, OnDestroy {
  isVisible = false;
  // Controla la aparición/ocultamiento del sidebar lateral (slide-in desde
  // la izquierda) cuando se llega a este componente. Solo aplica en escritorio.
  sidebarVisible = false;
  isMobile: boolean = window.innerWidth <= 1024;
  observer!: IntersectionObserver;
  @ViewChild('achievementsViewport', { static: false }) achievementsViewport!: ElementRef;
  @ViewChild('achievementsTrack', { static: false }) achievementsTrack!: ElementRef;
  @ViewChild('aboutContainer', { static: false }) aboutContainer!: ElementRef;
  @ViewChild('aboutLeft', { static: false }) aboutLeft!: ElementRef;
  @ViewChild('aboutRight', { static: false }) aboutRight!: ElementRef;
  private resizeTimeout: any;

  // Logros destacados
  logros = [
    { icon: 'fas fa-users', title: 'Trabajo en Equipo', description: 'Colaboración en proyectos universitarios y extracurriculares' },
    { icon: 'fas fa-book-open', title: 'Aprendizaje Continuo', description: 'Me gusta aprender cosas nuevas y ser curioso' },
    { icon: 'fas fa-comments', title: 'Habilidades de Comunicación', description: 'Capaz de explicar conceptos técnicos a audiencias no técnicas' },
    { icon: 'fas fa-sync-alt', title: 'Adaptabilidad', description: 'Me adapto rápidamente a nuevas tecnologías y entornos de trabajo' },
    { icon: 'fas fa-lightbulb', title: 'Pensamiento Crítico', description: 'Habilidad para analizar problemas y encontrar soluciones efectivas' },
    { icon: 'fas fa-clock', title: 'Gestión del Tiempo', description: 'Capaz de manejar múltiples tareas y cumplir con los plazos' },
    { icon: 'fas fa-paint-brush', title: 'Creatividad', description: 'Aporto ideas innovadoras en proyectos y soluciones' },
    { icon: 'fas fa-user-tie', title: 'Liderazgo', description: 'Experiencia liderando equipos en proyectos universitarios' },
    { icon: 'fas fa-mountain', title: 'Resiliencia', description: 'Capaz de superar desafíos y aprender de los errores' },
    { icon: 'fas fa-laptop-code', title: 'Habilidades Técnicas', description: 'Conocimiento en lenguajes de programación y herramientas tecnológicas' },
    { icon: 'fas fa-heart', title: 'Empatía', description: 'Capaz de entender y compartir los sentimientos de los demás' },
    { icon: 'fas fa-handshake-angle', title: 'Habilidades de Negociación', description: 'Capaz de llegar a acuerdos beneficiosos en situaciones de conflicto' },
    { icon: 'fas fa-project-diagram', title: 'Pensamiento Estratégico', description: 'Capaz de planificar a largo plazo y anticipar desafíos futuros' }
  ];

  // Duplicamos logros para crear efecto infinito en el carrusel
  get logrosDuplicados() {
    return [...this.logros, ...this.logros];
  }

  constructor(private el: ElementRef, private renderer: Renderer2, private sidebarService: SidebarService) {}

  ngOnInit() {
    // Activamos animación solo cuando la sección está visible
    this.observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.isVisible = true;   // activa animación
          this.setSidebar(true);   // el sidebar lateral entra desde la izquierda
        } else {
          this.isVisible = false;  // pausa animación
          this.setSidebar(false);  // y se vuelve a esconder al salir de la sección
        }
      });
    }, { threshold: 0.2 });

    this.observer.observe(this.el.nativeElement);
  }

  /**
   * Muestra/oculta el sidebar lateral (solo escritorio) y notifica al layout
   * para que el header superior haga fade y el contenido se empuje a la derecha.
   */
  private setSidebar(active: boolean) {
    const shouldShow = active && !this.isMobile;
    this.sidebarVisible = shouldShow;
    this.sidebarService.setActive(shouldShow);
  }

  ngAfterViewInit() {
    // initial adjustment for desktop to avoid cutting cards
    setTimeout(() => this.adjustViewportHeight(), 50);
  }

  @HostListener('window:resize')
  onWindowResize() {
    this.isMobile = window.innerWidth <= 1024;
    // si pasamos a móvil, nos aseguramos de no dejar el sidebar de escritorio activo
    if (this.isMobile && this.sidebarVisible) {
      this.setSidebar(false);
    }
    // debounce resize
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => this.adjustViewportHeight(), 120);
  }

  private adjustViewportHeight() {
    try {
      const viewportEl = this.achievementsViewport?.nativeElement as HTMLElement | undefined;
      const trackEl = this.achievementsTrack?.nativeElement as HTMLElement | undefined;
      const aboutLeftEl = this.aboutLeft?.nativeElement as HTMLElement | undefined;
      const aboutRightEl = this.aboutRight?.nativeElement as HTMLElement | undefined;
      if (!viewportEl || !trackEl) return;

      // On desktop (where we use vertical scrolling) ensure viewport height matches tallest card
      const desktop = window.innerWidth >= 1024;
      if (!desktop) {
        // remove any explicit height on smaller screens
        this.renderer.removeStyle(viewportEl, 'height');
        if (aboutRightEl) this.renderer.removeStyle(aboutRightEl, 'height');
        return;
      }

      const cards = trackEl.querySelectorAll('.achievement-card');
      let maxH = 0;
      cards.forEach((c: Element) => {
        const el = c as HTMLElement;
        const h = el.offsetHeight;
        if (h > maxH) maxH = h;
      });

      // If we can measure left column, make right column height match it so the carousel
      // fills the component vertically and cards are fully visible.
      if (aboutLeftEl && aboutRightEl) {
        const leftH = aboutLeftEl.offsetHeight;
        if (leftH > 0) {
          this.renderer.setStyle(aboutRightEl, 'height', `${leftH}px`);
          // set viewport to match available height (subtract small gaps if needed)
          const finalH = leftH; // keep equal; CSS gap handled by internal layout
          this.renderer.setStyle(viewportEl, 'height', `${finalH}px`);
          return;
        }
      }

      if (maxH > 0) {
        // fallback: use tallest card height
        const finalH = maxH + 20;
        this.renderer.setStyle(viewportEl, 'height', `${finalH}px`);
      }
    } catch (err) {
      // fail silently
      console.warn('adjustViewportHeight error', err);
    }
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
    // evitamos dejar el layout empujado si se destruye el componente
    this.setSidebar(false);
  }
}
