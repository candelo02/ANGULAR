import { Component } from '@angular/core';
import { DemoPipeComponent } from '../components/demo-pipe/demo-pipe.component';
import { ListaTareasComponent } from '../components/lista-tareas/lista-tareas.component';
import { SaludoComponent } from '../components/saludo/saludo.component';
import { TareasServicioComponent } from '../components/tareas-servicio/tareas-servicio.component';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [SaludoComponent, ListaTareasComponent, TareasServicioComponent, DemoPipeComponent],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.scss'
})
export class InicioComponent {

}
