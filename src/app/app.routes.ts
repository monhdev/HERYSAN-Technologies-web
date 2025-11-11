import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Principal } from './components/principal/principal';
import { Secundaria } from './components/secundaria/secundaria';

export const routes: Routes = [

  { path: '', component: Home },  // Ruta por defecto

  { path: 'principal', component: Principal},

  { path: 'secundaria', component: Secundaria},

  { path: '**', redirectTo: '' }  // Ruta wildcard para páginas no encontradas


];
