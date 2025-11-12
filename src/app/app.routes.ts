import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Principal } from './components/principal/principal';
import { Secundaria } from './components/secundaria/secundaria';
import { Carousel3 } from './components/carousel3/carousel3';
import { Carousel } from './components/carousel/carousel';

export const routes: Routes = [

  { path: '', component: Home },  // Ruta por defecto

  { path: 'principal', component: Principal},

  { path: 'secundaria', component: Secundaria},

  { path: 'carousel', component: Carousel},

  { path: 'carousel3', component: Carousel3},

  { path: '**', redirectTo: '' }  // Ruta wildcard para páginas no encontradas


];
