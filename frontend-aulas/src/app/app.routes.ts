import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Home } from './pages/home/home';
import { AulasComponent } from './components/aulas/aulas';
import { ProfesoresComponent } from './components/profesores/profesores';


export const routes: Routes = [
  { path: '', component: Login },
  { path: 'home', component: Home },
  { path: 'aulas', component: AulasComponent },
  { path: 'profesores', component: ProfesoresComponent }
];
