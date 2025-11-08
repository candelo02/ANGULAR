import { Injectable } from '@angular/core';

export interface TareaItem {
  id: number;
  titulo: string;
  descripcion: string;
  completada: boolean;
  fechaCreacion: Date;
}

@Injectable({
  providedIn: 'root'
})
export class TareasService {
  private tareas: TareaItem[] = [
    {
      id: 1,
      titulo: 'Aprender Angular',
      descripcion: 'Estudiar los conceptos básicos de Angular',
      completada: true,
      fechaCreacion: new Date('2025-01-01')
    },
    {
      id: 2,
      titulo: 'Crear componentes',
      descripcion: 'Implementar componentes standalone',
      completada: true,
      fechaCreacion: new Date('2025-01-02')
    },
    {
      id: 3,
      titulo: 'Implementar servicios',
      descripcion: 'Crear servicios para manejo de datos',
      completada: false,
      fechaCreacion: new Date('2025-01-03')
    },
    {
      id: 4,
      titulo: 'Configurar rutas',
      descripcion: 'Agregar enrutamiento a la aplicación',
      completada: false,
      fechaCreacion: new Date('2025-01-04')
    },
    {
      id: 5,
      titulo: 'Crear pipes personalizados',
      descripcion: 'Implementar transformaciones de datos',
      completada: false,
      fechaCreacion: new Date('2025-01-05')
    }
  ];

  constructor() { }

  obtenerTareas(): TareaItem[] {
    return this.tareas;
  }

  obtenerTareaPorId(id: number): TareaItem | undefined {
    return this.tareas.find(tarea => tarea.id === id);
  }

  agregarTarea(tarea: Omit<TareaItem, 'id' | 'fechaCreacion'>): TareaItem {
    const nuevaId = this.tareas.length > 0
      ? Math.max(...this.tareas.map(t => t.id)) + 1
      : 1;

    const nuevaTarea: TareaItem = {
      ...tarea,
      id: nuevaId,
      fechaCreacion: new Date()
    };

    this.tareas.push(nuevaTarea);
    return nuevaTarea;
  }

  actualizarTarea(id: number, tareaActualizada: Partial<TareaItem>): boolean {
    const index = this.tareas.findIndex(t => t.id === id);
    if (index !== -1) {
      this.tareas[index] = { ...this.tareas[index], ...tareaActualizada };
      return true;
    }
    return false;
  }

  eliminarTarea(id: number): boolean {
    const index = this.tareas.findIndex(t => t.id === id);
    if (index !== -1) {
      this.tareas.splice(index, 1);
      return true;
    }
    return false;
  }

  toggleCompletada(id: number): boolean {
    const tarea = this.tareas.find(t => t.id === id);
    if (tarea) {
      tarea.completada = !tarea.completada;
      return true;
    }
    return false;
  }
}
