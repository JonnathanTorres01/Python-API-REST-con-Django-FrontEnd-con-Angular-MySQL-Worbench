import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideClientHydration } from '@angular/platform-browser';

import { Home } from './pages/home/home';
import { Login } from './components/login/login'; // 👈 IMPORTANTE
import { AulasComponent } from './components/aulas/aulas';
import { ProfesoresComponent } from './components/profesores/profesores';
import { AsignacionComponent } from './components/asignacion/asignacion';


export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter([
      { path: 'login', component: Login },   // 👈 LOGIN
      { path: 'home', component: Home },     // Home
      { path: 'aulas', component: AulasComponent },     // Aulas
      { path: 'profesores', component: ProfesoresComponent }, // Profesores
      { path: 'asignaciones', component: AsignacionComponent }, // Asignaciones
      { path: '', redirectTo: 'login', pathMatch: 'full' } // 👈 INICIO
    ]),
    provideClientHydration()
  ]
};