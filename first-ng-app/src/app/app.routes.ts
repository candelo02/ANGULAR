import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'inicio'
  },
  {
    path: 'inicio',
    loadComponent: () => {
      return import('./inicio/inicio.component').then((m) => m.InicioComponent);
    },
  },
  {
    path: 'acerca',
    loadComponent: () => {
      return import('./acerca/acerca.component').then((m) => m.AcercaComponent);
    },
  },
  {
    path: 'home',
    loadComponent: () => {
      return import('./home/home.component').then((m) => m.HomeComponent);
    },
  },
  {
    path: 'todos',
    loadComponent: () => {
      return import('./todos/todos.component').then((m) => m.TodosComponent);
    },
  },
];
