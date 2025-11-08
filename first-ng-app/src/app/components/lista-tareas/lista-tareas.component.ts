import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Tarea {
  id: number;
  titulo: string;
  completada: boolean;
}

@Component({
  selector: 'app-lista-tareas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lista-tareas.component.html',
  styleUrl: './lista-tareas.component.scss'
})
export class ListaTareasComponent {
  tareas: Tarea[] = [
    { id: 1, titulo: 'Aprender Angular', completada: false },
    { id: 2, titulo: 'Crear componentes', completada: true },
    { id: 3, titulo: 'Implementar servicios', completada: false }
  ];

  nuevaTarea: string = '';

  agregarTarea() {
    if (this.nuevaTarea.trim()) {
      const nuevaId = this.tareas.length > 0
        ? Math.max(...this.tareas.map(t => t.id)) + 1
        : 1;

      this.tareas.push({
        id: nuevaId,
        titulo: this.nuevaTarea,
        completada: false
      });

      this.nuevaTarea = '';
    }
  }

  eliminarTarea(id: number) {
    this.tareas = this.tareas.filter(tarea => tarea.id !== id);
  }

  toggleCompletada(tarea: Tarea) {
    tarea.completada = !tarea.completada;
  }
}
