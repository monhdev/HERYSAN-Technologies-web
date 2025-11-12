import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Principal } from './components/principal/principal';
import { Secundaria } from './components/secundaria/secundaria';
import { Carousel3 } from './components/carousel3/carousel3';
import { Carousel } from './components/carousel/carousel';
import { Carousel2 } from './components/carousel2/carousel2';
import { Scroll } from './components/scroll/scroll'

export const routes: Routes = [

  { path: '', component: Home },  // Ruta por defecto

  { path: 'principal', component: Principal},

  { path: 'secundaria', component: Secundaria},

  { path: 'carousel', component: Carousel},

  { path: 'carousel2', component: Carousel2},

  { path: 'carousel3', component: Carousel3},

  { path: 'scroll', component: Scroll},

  { path: '**', redirectTo: '' }  // Ruta wildcard para páginas no encontradas


];
