import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TareaItem, TareasService } from '../../services/tareas.service';

@Component({
  selector: 'app-tareas-servicio',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tareas-servicio.component.html',
  styleUrl: './tareas-servicio.component.scss'
})
export class TareasServicioComponent implements OnInit {
  tareas: TareaItem[] = [];
  nuevoTitulo: string = '';
  nuevaDescripcion: string = '';

  constructor(private tareasService: TareasService) {}

  ngOnInit() {
    this.cargarTareas();
  }

  cargarTareas() {
    this.tareas = this.tareasService.obtenerTareas();
  }

  agregarTarea() {
    if (this.nuevoTitulo.trim()) {
      this.tareasService.agregarTarea({
        titulo: this.nuevoTitulo,
        descripcion: this.nuevaDescripcion,
        completada: false
      });
      this.nuevoTitulo = '';
      this.nuevaDescripcion = '';
      this.cargarTareas();
    }
  }

  eliminarTarea(id: number) {
    this.tareasService.eliminarTarea(id);
    this.cargarTareas();
  }

  toggleCompletada(id: number) {
    this.tareasService.toggleCompletada(id);
    this.cargarTareas();
  }
}
