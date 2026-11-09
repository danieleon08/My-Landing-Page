import { ChangeDetectorRef, Component, HostListener, NgZone, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-header-top',
  templateUrl: './header-top.component.html',
  styleUrls: ['./header-top.component.css']
})
export class HeaderTopComponent implements OnInit, OnDestroy {

  constructor(private zone: NgZone, private cdr: ChangeDetectorRef) {}

  navItems = [
    { name: 'Inicio', url: '#', icon: 'fas fa-home' },
    { name: 'Sobre mi', url: '#sobre-mi', icon: 'fas fa-user' },
    { name: 'Cursos', url: '#cursos', icon: 'fas fa-graduation-cap' },
    { name: 'Proyectos', url: '#proyectos', icon: 'fas fa-briefcase' },
    { name: 'Contacto', url: '#contacto', icon: 'fas fa-envelope' }
  ];

  activeTab = 'Inicio';
  isMobile = false;

  private scrollRaf = 0;

  ngOnInit() {
    this.checkScreenSize();
    // El scroll se escucha fuera de la zona de Angular (passive) y se agrupa
    // en un solo cálculo por frame: así no se dispara la detección de cambios
    // de toda la app en cada evento de scroll, ni se fuerzan lecturas de
    // layout repetidas mientras el sidebar entra/sale.
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScrollEvent, { passive: true });
    });
    this.onWindowScroll(); // Check initial position
  }

  ngOnDestroy() {
    // Este componente se crea/destruye al pasar por "Sobre mí":
    // limpiamos los listeners para no acumularlos.
    window.removeEventListener('scroll', this.onScrollEvent);
    cancelAnimationFrame(this.scrollRaf);
  }

  @HostListener('window:resize')
  checkScreenSize() {
    this.isMobile = window.innerWidth < 768;
  }

  private isAnimatingScroll = false;

  setActiveTab(name: string, event: Event) {
    event.preventDefault();
    this.activeTab = name;
    const item = this.navItems.find(i => i.name === name);
    if (item) {
      const id = item.url.replace('#', '');
      if (id === '') {
        this.smoothScrollTo(0);
      } else {
        const element = document.getElementById(id);
        if (element) {
          const headerOffset = 100;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          this.smoothScrollTo(offsetPosition);
        }
      }
    }
  }

  /**
   * Scroll animado propio: a diferencia del `behavior: "smooth"` nativo
   * (que en distancias largas se siente como un salto), aquí controlamos
   * la duración y la curva de easing para que se "recorra" el sitio.
   */
  private smoothScrollTo(targetPosition: number) {
    const startPosition = window.pageYOffset;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const destination = Math.max(0, Math.min(targetPosition, maxScroll));
    const distance = destination - startPosition;

    if (Math.abs(distance) < 1) return;

    // La duración escala con la distancia para mantener una velocidad
    // constante y agradable, con límites para que nunca sea brusco ni eterno.
    const duration = Math.min(1600, Math.max(700, Math.abs(distance) * 0.6));
    let startTime: number | null = null;

    this.isAnimatingScroll = true;

    // easeInOutCubic: arranca suave, acelera en el medio y frena al llegar.
    const easeInOutCubic = (t: number): number =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);

      window.scrollTo(0, startPosition + distance * eased);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        this.isAnimatingScroll = false;
      }
    };

    requestAnimationFrame(step);
  }

  lastScrollTop = 0;
  isHidden = false;

  /** Agrupa los eventos de scroll en un único cálculo por frame. */
  private onScrollEvent = () => {
    if (this.scrollRaf) return;
    this.scrollRaf = requestAnimationFrame(() => {
      this.scrollRaf = 0;
      const prevHidden = this.isHidden;
      const prevTab = this.activeTab;
      this.onWindowScroll();
      // Solo se actualiza la vista (de este componente) si algo cambió.
      if (prevHidden !== this.isHidden || prevTab !== this.activeTab) {
        this.cdr.detectChanges();
      }
    });
  };

  onWindowScroll() {
    const st = window.pageYOffset || document.documentElement.scrollTop;

    // Determine scroll direction (mantenemos la barra visible mientras
    // dura la animación de navegación para que se vea el recorrido).
    if (this.isAnimatingScroll) {
      this.isHidden = false;
    } else if (st > this.lastScrollTop && st > 100) {
      // Scrolling Down
      this.isHidden = true;
    } else {
      // Scrolling Up
      this.isHidden = false;
    }
    this.lastScrollTop = st <= 0 ? 0 : st; // For Mobile or negative scrolling

    const sections = this.navItems.map(item => {
      const id = item.url.replace('#', '');
      // Handle 'Home' which might be top of page or specific section
      if (id === '') return document.body;
      return document.getElementById(id);
    });

    const scrollPosition = window.scrollY + 100; // Offset for header height

    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i];
      if (section) {
        const offsetTop = section.offsetTop || 0; // Body might not have offsetTop in some contexts, usually 0
        if (scrollPosition >= offsetTop) {
          this.activeTab = this.navItems[i].name;
          break;
        }
      }
    }
  }
}
