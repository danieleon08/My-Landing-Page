import { Component, OnInit, OnDestroy, HostListener, ViewChild, ElementRef, AfterViewInit, Renderer2 } from '@angular/core';

export interface Course {
  image: string;
  title: string;
  description: string;
  modalidad: string;
  caracteristicas: string[];
  certificado: string;
}

@Component({
  selector: 'app-cursos',
  templateUrl: './cursos.component.html',
  styleUrls: ['./cursos.component.css']
})
export class CursosComponent implements OnInit, OnDestroy, AfterViewInit {
  // 🌟 Cursos (carrusel)
  courses: Course[] = [
    { image: '/assets/images/curso-calidad-software.jpg', title: 'Calidad del Software - Sena', description: 'Curso en el Sena sobre la calidad del Software y las diferentes normas ISO', modalidad: 'Online',
      caracteristicas: [
        'Fundamentos de aseguramiento y control de calidad del software',
        'Normas ISO aplicadas a la calidad de productos y procesos',
        'Métricas e indicadores para evaluar la calidad',
        'Pruebas, verificación y validación del software'
      ],
      certificado: '/assets/images/certificado-calidad-software.png' },
    { image: 'https://www.genwords.com/wp-content/uploads/2017/03/HubSpot-1.jpg', title: 'Curso en marketing digital - HubSpot', description: 'El titular de este certificado es competente en marketing digital con mentalidad inbound. Conoce como crear contenidos para motores de busqueda, optimizar un sitio web, crear una estrategia de redes sociales, usar videos para atraer a su audiencia, amplificar mensajes con publicidad de pago y medir los resultados de sus esfuerzos.', modalidad: 'Online',
      caracteristicas: [
        'Definir la mejor estrategia de SEO para tu empresa',
        'Cómo crear un email de alto rendimiento',
        'Crear contenido de blog que tu audiencia quiera leer y compartir',
        'Mejorar el rendimiento del sitio web',
        'Crear una estrategia de video marketing exitosa',
        'Desarrollar una estrategia de redes sociales'
      ],
      certificado: '/assets/images/certificadomarkeringdigitalhubspot.png' },
    { image: 'https://www.javeriana.edu.co/recursosdb/704339/6116923/Mesa%20de%20trabajo%2099%20copia%203.png/52cb4ae7-0b89-8087-1af3-e8ce7ed92796', title: 'Javeriana Territorio Emprendedor', description: 'Participé en el programa "Javeriana Territorio Emprendedor".', modalidad: 'Presencial',
      caracteristicas: [
        'Validación de ideas y modelos de negocio',
        'Acompañamiento y mentoría emprendedora',
        'Desarrollo de habilidades de pitch y presentación',
        'Trabajo colaborativo en proyectos reales'
      ],
      certificado: '/assets/images/certificado-emprendimiento-javeriana.png' },
    { image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4lxgP9MCKfhisxdqCvKsGy0VYAfpWSfIPSQIHWsZSrsp6I6lmZKPGdRs&s=10', title: 'Prompting Responsable - Microsoft', description: 'Curso de prompting responsable en IA, desarrollado por Microsoft y Founderz.', modalidad: 'Online',
      caracteristicas: [
        'Principios de uso responsable de la IA generativa',
        'Diseño de prompts efectivos y éticos',
        'Mitigación de sesgos y riesgos en los resultados',
        'Buenas prácticas avaladas por Microsoft y Founderz'
      ],
      certificado: '/assets/images/certificado-promting-responsable.png' },
    { image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFmSHVHNeO1x6dCPXq5d1Fb_33f9UXdbaonw&s', title: 'Ingles B1 - American School Way', description: 'Hice un curso en American School Way donde alcance un nivel B1 en Ingles', modalidad: 'Presencial',
      caracteristicas: [
        'Nivel B1 según el Marco Común Europeo (MCER)',
        'Comprensión oral y escrita en contextos cotidianos',
        'Conversación fluida sobre temas conocidos',
        'Gramática y vocabulario de nivel intermedio'
      ],
      certificado: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFmSHVHNeO1x6dCPXq5d1Fb_33f9UXdbaonw&s' },
    { image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-2BTegCPjh5NXNFlQcdfxPFbdV3Y_1bSgzCkjZ4Yn_jp__Zx9Ysf1B8Tr&s=10', title: 'Transformación Digital - MIT', description: 'Curso de Transformación Digital para empresas, MIT Professional Education.', modalidad: 'Online',
      caracteristicas: [
        'Estrategias de transformación digital empresarial',
        'Impacto de las tecnologías emergentes en los negocios',
        'Gestión del cambio y cultura organizacional',
        'Casos de estudio de MIT Professional Education'
      ],
      certificado: '/assets/images/certificado-transformacion-digital.png' },
    { image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNCObqnzWneBa0iTZsC5rsLKuI9YbZPUBUKw&s', title: 'Curso de Desarrollo con IA', description: 'En este curso consolidé mi transición de la simple improvisación con prompts a un flujo de trabajo estructurado y estratégico con IA. Aprendí a integrar y orquestar herramientas y sistemas multiagente para acelerar el desarrollo, delegando tareas complejas como el análisis de requisitos, la generación de código, la detección de errores y la optimización de calidad. Todo esto manteniendo siempre el control del proyecto mediante la definición precisa de contextos, reglas y límites para garantizar soluciones alineadas con los objetivos técnicos.', modalidad: 'Online',
      caracteristicas: [
        'Estrategias de desarrollo con IA basadas en criterio, velocidad y control',
        'Implementación y control de agentes de IA para la construcción y mejora de código',
        'Orquestación de sistemas multiagente para el trabajo en equipo (análisis, desarrollo y QA)',
        'Diseño de flujos de trabajo avanzados mediante ingeniería de contexto y reglas claras',
        'Conceptos de guardarailes e ingenieria de Arneses para mejorar el contexto que se le da al agente'
],
      certificado: '/assets/images/certificado-ia-desarrollo.png' },
    { image: 'https://keepcoding.io/wp-content/uploads/2022/04/image-2.png', title: 'Arquitectura y diseño de Software - UPM', description: 'Curso centrado en el diseño y modelado de soluciones software de calidad. Abarca la definición de arquitecturas, componentes, módulos e interfaces, aplicando patrones arquitectónicos y metodologías de ingeniería del software para satisfacer requisitos funcionales y atributos de calidad. Desarrolla habilidades para analizar problemas, tomar decisiones de diseño con criterios de eficiencia y modularidad, y trabajar colaborativamente en proyectos de desarrollo complejos.', modalidad: 'Presencial',
      caracteristicas: [
        'Definición de arquitecturas, componentes e interfaces',
        'Aplicación de patrones arquitectónicos',
        'Criterios de eficiencia, modularidad y calidad',
        'Modelado de soluciones software complejas'
      ],
      certificado: '/assets/images/certificado-upm-materias.png' },
    { image: 'https://media.licdn.com/dms/image/v2/D4E12AQHA4djYqBQMig/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1698380306062?e=2147483647&v=beta&t=mkPRioBKn8aU0GPw4BZh7hPNq_2GYG3Fh9XWI0gj4MI', title: 'Mineria de datos - UPM', description: 'Curso enfocado en la extracción de conocimiento útil a partir de grandes volúmenes de datos. Abarca los principales tipos de problemas de análisis de datos y las técnicas para resolverlos, con énfasis en laboratorios prácticos. Desarrolla pensamiento crítico y la capacidad de integrar soluciones de TI para apoyar la toma de decisiones en organizaciones.', modalidad: 'Presencial',
      caracteristicas: [
        'Extracción de conocimiento desde grandes volúmenes de datos',
        'Principales tipos de problemas de análisis de datos',
        'Técnicas prácticas en laboratorios aplicados',
        'Apoyo a la toma de decisiones en organizaciones'
      ],
      certificado: '/assets/images/certificado-upm-materias.png' },
    { image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5G-IervjnY4P1dsxguvWhGY1BX3rFM4XiBA&s', title: 'Sistemas y servicios de Navegación GPS - UPM', description: 'Curso orientado al desarrollo de aplicaciones basadas en GPS y geoinformática. Cubre desde el manejo de receptores GPS reales hasta el desarrollo de software para lectura y tratamiento de datos de navegación, su representación en cartografía digital y la creación de mashups geolocalizados. Incluye prácticas con dispositivos reales para adquirir experiencia aplicada en servicios y aplicaciones georeferenciadas.', modalidad: 'Presencial',
      caracteristicas: [
        'Manejo de receptores GPS reales',
        'Lectura y tratamiento de datos de navegación',
        'Representación en cartografía digital',
        'Creación de mashups geolocalizados'
      ],
      certificado: '/assets/images/certificado-upm-materias.png' },
    { image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRtYr3rhtzrDJMCfXC4g0kpIXyrfiJeaFSN7Zvk0xy3A&s=10', title: 'Curso desarrollo web con IA integrada - Udemy', description: 'Formación intensiva en desarrollo web moderno y aplicaciones inteligentes. Dominé la construcción frontend (HTML5, CSS3, JS) y backend (Node.js, Express), integrándolos con las APIs de OpenAI y DeepSeek. Aprendí a gestionar ingeniería de prompts, control de tokens y arquitectura de Asistentes/Threads, desarrollando proyectos reales como chatbots de negocios, traductores a medida y generadores multimedia (texto, imagen y audio) listos para producción.', modalidad: 'Online',
      caracteristicas: [
        'Frontend con HTML5, CSS3 y JavaScript',
        'Backend con Node.js y Express',
        'Integración con las APIs de OpenAI y DeepSeek',
        'Ingeniería de prompts, control de tokens y Asistentes/Threads',
        'Proyectos reales: chatbots, traductores y generadores multimedia'
      ],
      certificado: '/assets/images/certificado-integracion-ia.png' }
  ];

  // 🪟 Estado de la ventana de detalle del curso
  selectedCourse: Course | null = null;
  // Punto de origen (centro de la tarjeta pulsada) para la transición de apertura
  originX = 0;
  originY = 0;

  currentIndex = 0;
  visibleCards = 3; // 🌟 número de tarjetas visibles (depende del ancho de pantalla)
  slides: any[] = []; // includes clones for infinite looping
  private carouselIntervalId: any;
  currentTranslate = 0; // px translate for the track

  // Variables para swipe
  private touchStartX = 0;
  private touchEndX = 0;
  private isTransitioning = false;
  private isDragging = false;
  private dragStartX = 0;
  private dragDeltaX = 0;
  private startTranslatePx = 0;
  private autoplayWasRunning = false;
  private wasDragged = false; // evita abrir la ventana tras un swipe
  supportsPointer = typeof window !== 'undefined' && 'PointerEvent' in window;
  private rafId: number | null = null;
  private pendingTranslate = 0;
  private globalMoveUnlisten: (() => void) | null = null;
  private globalUpUnlisten: (() => void) | null = null;
  private globalCancelUnlisten: (() => void) | null = null;

  @ViewChild('track', { static: false }) trackRef!: ElementRef<HTMLDivElement>;
  @ViewChild('carousel', { static: false }) carouselRef!: ElementRef<HTMLDivElement>;
  constructor(private renderer: Renderer2) { }

  ngOnInit(): void {
    this.updateVisibleCards(); // ajustar al iniciar (this will setup slides)

    // 🌟 Movimiento automático del carrusel
    this.carouselIntervalId = setInterval(() => {
      this.nextSlide();
    }, 4000);
    // prefer pointer events if present
    this.supportsPointer = typeof window !== 'undefined' && 'PointerEvent' in window;
  }

  ngAfterViewInit(): void {
    // ensure track has no jumping animation at setup
    // if slides are already setup, set px translate
    setTimeout(() => this.updateTranslate(false), 0);
  }

  ngOnDestroy(): void {
    if (this.carouselIntervalId) {
      clearInterval(this.carouselIntervalId);
    }
  }

  // 🔥 Navegación del carrusel
  nextSlide(): void {
    if (this.isTransitioning) return;
    this.isTransitioning = true;
    this.currentIndex++;
    this.updateTranslate(true);
  }

  prevSlide(): void {
    if (this.isTransitioning) return;
    this.isTransitioning = true;
    this.currentIndex--;
    this.updateTranslate(true);
  }

  // 🪟 Abrir / cerrar la ventana de detalle del curso
  openCourse(course: Course, event?: Event): void {
    // Evita abrir la ventana si el usuario estaba arrastrando el carrusel
    if (this.isDragging || this.wasDragged) return;
    // Captura el centro de la tarjeta pulsada para que el detalle "salga" de ella
    const card = event?.currentTarget as HTMLElement | undefined;
    if (card) {
      const rect = card.getBoundingClientRect();
      this.originX = rect.left + rect.width / 2;
      this.originY = rect.top + rect.height / 2;
    } else {
      this.originX = window.innerWidth / 2;
      this.originY = window.innerHeight / 2;
    }
    this.selectedCourse = course;
    // Pausar autoplay mientras la ventana está abierta
    if (this.carouselIntervalId) {
      clearInterval(this.carouselIntervalId);
      this.carouselIntervalId = null;
    }
  }

  closeCourse(): void {
    this.selectedCourse = null;
    // Reanudar autoplay al cerrar la ventana
    if (!this.carouselIntervalId) {
      this.carouselIntervalId = setInterval(() => this.nextSlide(), 4000);
    }
  }

  // 📱 Swipe en móviles
  onTouchStart(event: TouchEvent): void {
    if (this.supportsPointer) return; // prefer pointer handlers when supported
    if (!this.isDragging) this.startDrag(event.touches[0].clientX);
  }

  onTouchMove(event: TouchEvent): void {
    if (this.supportsPointer) return;
    this.moveDrag(event.touches[0].clientX, event);
  }

  onTouchEnd(): void {
    if (this.supportsPointer) return;
    this.finishDrag();
  }

  onPointerDown(event: PointerEvent): void {
    if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return;
    if (!this.isDragging) this.startDrag(event.clientX);
    // capture pointer on the carousel to ensure move/up still arrive when pointer leaves
    try {
      this.carouselRef?.nativeElement?.setPointerCapture(event.pointerId);
    } catch (e) {
      // ignore if not supported or element removed
    }
    // attach global listeners so we don't lose move/up when pointer leaves the element
    if (!this.globalMoveUnlisten) {
      this.globalMoveUnlisten = this.renderer.listen('window', 'pointermove', (e: PointerEvent) => this.onPointerMove(e));
    }
    if (!this.globalUpUnlisten) {
      this.globalUpUnlisten = this.renderer.listen('window', 'pointerup', (e: PointerEvent) => this.onPointerUp(e));
    }
    if (!this.globalCancelUnlisten) {
      this.globalCancelUnlisten = this.renderer.listen('window', 'pointercancel', (e: PointerEvent) => this.onPointerUp(e));
    }
  }

  onPointerMove(event: PointerEvent): void {
    if (!this.isDragging) return;
    if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return;
    this.moveDrag(event.clientX, event as any);
  }

  onPointerUp(event: PointerEvent): void {
    if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return;
    this.finishDrag();
    try {
      this.carouselRef?.nativeElement?.releasePointerCapture(event.pointerId);
    } catch (e) {
      // ignore
    }
    // remove global listeners
    if (this.globalMoveUnlisten) {
      this.globalMoveUnlisten();
      this.globalMoveUnlisten = null;
    }
    if (this.globalUpUnlisten) {
      this.globalUpUnlisten();
      this.globalUpUnlisten = null;
    }
    if (this.globalCancelUnlisten) {
      this.globalCancelUnlisten();
      this.globalCancelUnlisten = null;
    }
  }

  private startDrag(clientX: number) {
    if (!this.carouselRef) return;
    this.isDragging = true;
    this.wasDragged = false;
    this.touchStartX = clientX;
    this.dragStartX = clientX;
    // use the current translate as starting point (keeps consistent with currentTransform)
    this.startTranslatePx = this.currentTranslate;
    if (this.trackRef && this.trackRef.nativeElement) {
      this.trackRef.nativeElement.style.transition = 'none';
    }
    if (this.carouselIntervalId) {
      clearInterval(this.carouselIntervalId);
      this.autoplayWasRunning = true;
      this.carouselIntervalId = null;
    }
  }

  private moveDrag(clientX: number, event?: Event) {
    if (!this.isDragging) return;
    this.dragDeltaX = clientX - this.dragStartX;
    if (Math.abs(this.dragDeltaX) > 8) this.wasDragged = true;
    // rely on CSS `touch-action` to avoid vertical scroll; don't call preventDefault here
    // because many browsers make touch listeners passive which causes preventDefault to fail
    const translate = this.startTranslatePx + this.dragDeltaX;
    this.pendingTranslate = translate;
    if (this.rafId == null) {
      this.rafId = requestAnimationFrame(() => {
        if (this.trackRef && this.trackRef.nativeElement) {
          this.trackRef.nativeElement.style.transform = `translateX(${this.pendingTranslate}px)`;
          this.currentTranslate = this.pendingTranslate;
        }
        this.rafId = null;
      });
    }
  }

  private finishDrag() {
    if (!this.isDragging) return;
    this.isDragging = false;

    // compute nearest slide index from currentTranslate so touch snapping works reliably
    const slideW = this.getSlideWidthPx() || 1;
    // ensure any pending RAF applied
    if (this.rafId != null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    const translateNow = this.currentTranslate;
    // index as a float (negative translate corresponds to positive index)
    const indexFloat = -translateNow / slideW;
    const nearest = Math.round(indexFloat);

    // restore transition for animated snap
    if (this.trackRef && this.trackRef.nativeElement) {
      this.trackRef.nativeElement.style.transition = '';
    }

    // snap to nearest index (will trigger onTransitionEnd to handle clones)
    this.currentIndex = nearest;
    this.isTransitioning = true;
    this.updateTranslate(true);

    // reset drag deltas
    this.touchStartX = 0;
    this.touchEndX = 0;
    this.dragDeltaX = 0;
    // mantener wasDragged hasta después del posible click sintético, luego limpiar
    if (this.wasDragged) {
      setTimeout(() => this.wasDragged = false, 0);
    }

    // resume autoplay if it was running
    if (this.autoplayWasRunning) {
      this.carouselIntervalId = setInterval(() => {
        this.nextSlide();
      }, 4000);
      this.autoplayWasRunning = false;
    }
  }

  // 📏 Ajustar visibleCards según tamaño de pantalla
  @HostListener('window:resize')
  updateVisibleCards(): void {
    if (window.innerWidth < 768) {
      this.visibleCards = 1;
    } else if (window.innerWidth < 1024) {
      this.visibleCards = 2;
    } else {
      this.visibleCards = 3;
    }
    // recreate slides (with clones) when visible count changes
    this.setupSlides();
  }

  private getSlideWidthPx(): number {
    // Prefer precise slide width from the first card to account for margins and responsive CSS
    if (this.trackRef && this.trackRef.nativeElement) {
      const first = this.trackRef.nativeElement.querySelector('.card') as HTMLElement | null;
      if (first) {
        const style = window.getComputedStyle(first);
        const marginLeft = parseFloat(style.marginLeft || '0');
        const marginRight = parseFloat(style.marginRight || '0');
        return first.offsetWidth + marginLeft + marginRight;
      }
    }

    if (!this.carouselRef) return 0;
    const carouselWidth = this.carouselRef.nativeElement.clientWidth;
    return carouselWidth / this.visibleCards;
  }

  private setupSlides(): void {
    const v = this.visibleCards;
    const c = this.courses.length;
    // when there are fewer courses than visible cards, just replicate to avoid blank space
    if (c <= v) {
      // duplicate courses enough times
      this.slides = [];
      while (this.slides.length < v * 3) {
        this.slides = this.slides.concat(this.courses);
      }
      this.currentIndex = 0;
      return;
    }

    const head = this.courses.slice(-v);
    const tail = this.courses.slice(0, v);
    this.slides = [...head, ...this.courses, ...tail];

    // start at first real slide (offset by head clones)
    this.currentIndex = v;
    // ensure no transition jump on setup
    this.updateTranslate(false);
  }

  onTransitionEnd(): void {
    const v = this.visibleCards;
    const c = this.courses.length;
    // if moved past the real slides on the right
    if (this.currentIndex >= v + c) {
      // jump back by removing c
      this.currentIndex -= c;
      this.updateTranslate(false);
    }

    // if moved into the left clones
    if (this.currentIndex < v) {
      this.currentIndex += c;
      this.updateTranslate(false);
    }

    // allow next navigation
    this.isTransitioning = false;
  }

  private disableTransitionTemporarily(): void {
    // when we need to jump without animation, temporarily remove transition on track
    if (!this.trackRef) return;
    const track = this.trackRef.nativeElement;
    track.style.transition = 'none';
    // force reflow
    void track.offsetWidth;
    // restore transition after a short delay (match CSS transition time)
    setTimeout(() => {
      track.style.transition = '';
    }, 50);
  }

  private updateTranslate(animate = true): void {
    if (!this.trackRef || !this.carouselRef) return;
    const track = this.trackRef.nativeElement;
    const px = -this.currentIndex * this.getSlideWidthPx();
    if (!animate) {
      track.style.transition = 'none';
    } else {
      track.style.transition = '';
    }
    track.style.transform = `translateX(${px}px)`;
    this.currentTranslate = px;
    // force reflow then restore transition if we disabled it earlier
    if (!animate) {
      void track.offsetWidth;
      setTimeout(() => track.style.transition = '', 20);
    }
  }
}
