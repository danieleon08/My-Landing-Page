import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MyprofileComponent } from './myprofile/myprofile.component';
import { AvisoBonoComponent } from './aviso-bono/aviso-bono.component';

const routes: Routes = [
  // Define your routes here

  { path: "", component: MyprofileComponent },
  // Página independiente: se muestra sin header, sidebar ni footer.
  {
    path: "aviso-bono",
    component: AvisoBonoComponent,
    title: "Bono PockWeb Lite | PockSite",
    data: { soloContenido: true }
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
