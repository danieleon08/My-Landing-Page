import { Component, AfterViewInit, ElementRef, NgZone, OnDestroy } from '@angular/core';

/** Posición de un icono dentro de la grilla de la pirámide. */
interface IconSlot {
  col: string; // valor para grid-column, p. ej. "3 / span 2"
  row: number; // valor para grid-row
}

/** Distribución en pirámide invertida de una categoría. */
interface PyramidLayout {
  cols: number;     // número de medias columnas de la grilla (2 × fila más ancha)
  slots: IconSlot[];
}

@Component({
  selector: 'app-tech',
  templateUrl: './tech.component.html',
  styleUrls: ['./tech.component.css']
})
export class TechComponent implements AfterViewInit, OnDestroy {

  // 🌟 Tecnologías organizadas por áreas fundamentales
  techCategories = [
    {
      name: 'Frontend Development',
      technologies: [
        { name: 'Angular', icon: 'fab fa-angular', color: '#DD0031' },
        { name: 'React', icon: 'fab fa-react', color: '#61DAFB' },
        { name: 'TypeScript', icon: 'fab fa-js-square', color: '#3178C6' },
        { name: 'JavaScript', icon: 'fab fa-js', color: '#F7DF1E' },
        { name: 'Next.js', icon: 'fas fa-code', color: '#000000' },
        { name: 'TailwindCSS', icon: 'fas fa-wind', color: '#38B2AC' },
        { name: 'CSS3', icon: 'fab fa-css3-alt', color: '#1572B6' },
        { name: 'HTML5', icon: 'fab fa-html5', color: '#E34F26' },
        { name: 'Figma', icon: 'fab fa-figma', color: '#F24E1E' }
      ]
    },
    {
      name: 'Backend Development',
      technologies: [
        { name: 'Node.js', icon: 'fab fa-node-js', color: '#339933' },
        { name: 'Spring Boot', icon: 'fas fa-leaf', color: '#6DB33F' },
        { name: 'FastAPI', icon: 'fas fa-bolt', color: '#009688' },
        { name: 'Java', icon: 'fab fa-java', color: '#007396' },
        { name: 'C', icon: 'fas fa-copyright', color: '#A8B9CC' },
        { name: 'C++', icon: 'fas fa-code', color: '#00599C' }
      ]
    },
    {
      name: 'Data Science & Analytics',
      technologies: [
        { name: 'Python', icon: 'fab fa-python', color: '#3776AB' },
        { name: 'R', icon: 'fas fa-chart-line', color: '#276DC3' },
        { name: 'Matlab', icon: 'fas fa-square', color: '#0076A8' },
        { name: 'Weka', icon: 'fas fa-brain', color: '#4A90E2' }
      ]
    },
    {
      name: 'Mobile Development',
      technologies: [
        { name: 'Kotlin', icon: 'fas fa-mobile', color: '#7F52FF' },
        { name: 'Flutter', icon: 'fas fa-feather', color: '#02569B' },
        { name: 'Dart', icon: 'fas fa-code', color: '#0175C2' },
        { name: 'Android Studio', icon: 'fab fa-android', color: '#3DDC84' }
      ]
    },
    {
      name: 'Databases',
      technologies: [
        { name: 'PostgreSQL', icon: 'fas fa-database', color: '#336791' },
        { name: 'MySQL', icon: 'fas fa-database', color: '#4479A1' },
        { name: 'Firebase', icon: 'fas fa-fire', color: '#FFCA28' },
        { name: 'Supabase', icon: 'fas fa-bolt', color: '#34b27b' }
      ]
    },
    {
      name: 'DevOps & Infrastructure',
      technologies: [
        { name: 'Docker', icon: 'fab fa-docker', color: '#2496ED' },
        { name: 'Git', icon: 'fab fa-git-alt', color: '#F05032' },
        { name: 'GitHub', icon: 'fab fa-github', color: '#181717' },
        { name: 'Vercel', icon: 'icon-vercel', color: '#FFFFFF' },
        { name: 'Dokploy', icon: 'fas fa-server', color: '#A1A1AA' },
      ]
    }
  ];

  /** Distribución en pirámide de cada categoría (mismo orden que techCategories). */
  layouts: PyramidLayout[] = this.buildLayouts(Infinity);

  private maxPerRow = Infinity;
  private intersectionObserver?: IntersectionObserver;
  private resizeObserver?: ResizeObserver;

  constructor(private el: ElementRef<HTMLElement>, private zone: NgZone) { }

  ngAfterViewInit(): void {
    const icons = this.el.nativeElement.querySelectorAll('.tech-icon');

    this.intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        } else {
          entry.target.classList.remove('visible'); // 🔄 vuelve a ocultarse si sale del viewport
        }
      });
    }, { threshold: 0.2 });

    icons.forEach((icon: Element) => this.intersectionObserver!.observe(icon));

    // Recalcula cuántos iconos caben por fila cuando cambia el ancho disponible
    // (resize de ventana o el sidebar empujando el contenido).
    const grid = this.el.nativeElement.querySelector<HTMLElement>('.tech-icons');
    if (grid) {
      this.resizeObserver = new ResizeObserver(() => this.updateMaxPerRow(grid));
      this.resizeObserver.observe(grid);
    }
  }

  ngOnDestroy(): void {
    this.intersectionObserver?.disconnect();
    this.resizeObserver?.disconnect();
  }

  /**
   * Lee el tamaño de tarjeta y separación desde las variables CSS (--card, --gap)
   * para que el CSS siga siendo la única fuente de verdad por breakpoint.
   */
  private updateMaxPerRow(grid: HTMLElement) {
    const style = getComputedStyle(grid);
    const card = parseFloat(style.getPropertyValue('--card')) || 140;
    const gap = parseFloat(style.getPropertyValue('--gap')) || 40;
    const width = grid.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const maxPerRow = Math.max(1, Math.floor((width + gap) / (card + gap)));

    if (maxPerRow === this.maxPerRow) return;
    this.maxPerRow = maxPerRow;
    // ResizeObserver no está parcheado por zone.js: volvemos a la zona para que
    // Angular aplique las nuevas posiciones.
    this.zone.run(() => (this.layouts = this.buildLayouts(maxPerRow)));
  }

  private buildLayouts(maxPerRow: number): PyramidLayout[] {
    return this.techCategories.map(category =>
      this.toSlots(this.pyramidRows(category.technologies.length, maxPerRow))
    );
  }

  /**
   * Reparte n iconos en el menor número de filas posible (para reducir la altura),
   * cada una con un icono menos que la anterior (pirámide invertida).
   * Ninguna fila supera maxPerRow. Ejemplos con 9 iconos:
   * caben 9 → 9 · caben 7 → 5·4 · caben 4 → 4·3·2 · caben 2 → 2·2·2·2·1.
   */
  private pyramidRows(n: number, maxPerRow: number): number[] {
    if (n <= 0) return [];
    const max = Math.max(1, Math.min(maxPerRow, n));

    // Con r filas decrecientes (t, t-1, ..., t-r+1) hace falta
    // r·t - r(r-1)/2 >= n. Se busca el menor r cuyo t quepa en la fila.
    for (let r = 1; r <= n; r++) {
      const top = Math.ceil((n + (r * (r - 1)) / 2) / r);
      if (top > max) continue;
      if (top - r + 1 < 1) break; // ya no hay pirámide válida

      const rows: number[] = [];
      let left = n;
      for (let i = 0; left > 0; i++) {
        const size = Math.min(top - i, left);
        rows.push(size);
        left -= size;
      }
      return rows;
    }

    // Espacio muy reducido: filas llenas de `max` iconos.
    const rows: number[] = [];
    for (let left = n; left > 0; left -= max) {
      rows.push(Math.min(max, left));
    }
    return rows;
  }

  /**
   * Convierte las filas en posiciones de grilla. La grilla usa medias columnas
   * (cada icono ocupa 2), así una fila con un icono menos se desplaza media
   * tarjeta y queda perfectamente centrada bajo la anterior.
   */
  private toSlots(rows: number[]): PyramidLayout {
    const widest = rows[0] ?? 1;
    const slots: IconSlot[] = [];
    rows.forEach((size, rowIndex) => {
      const offset = widest - size; // medias columnas a desplazar
      for (let j = 0; j < size; j++) {
        slots.push({ col: `${offset + 2 * j + 1} / span 2`, row: rowIndex + 1 });
      }
    });
    return { cols: widest * 2, slots };
  }
}
