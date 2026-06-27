import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { SidebarService } from './sidebar.service';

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

  private sidebarSub?: Subscription;

  constructor(private sidebarService: SidebarService) {}

  ngOnInit() {
    // El componente Aboutme es ahora el dueño del efecto dinámico: cuando el
    // sidebar lateral entra/sale, hacemos fade del header superior y empujamos
    // el contenido a la derecha para que el efecto se vea idéntico.
    this.sidebarSub = this.sidebarService.active$.subscribe(active => {
      this.showTopHeader = !active;
      this.layoutConSidebar = active;
    });
  }

  ngOnDestroy() {
    this.sidebarSub?.unsubscribe();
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
