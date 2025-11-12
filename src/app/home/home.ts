import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Principal } from "../components/principal/principal";
import { Secundaria } from "../components/secundaria/secundaria"
import { RouterLink } from "@angular/router";
import { Carousel } from '../components/carousel/carousel';
import { Carousel2 } from '../components/carousel2/carousel2';
import { Scroll } from '../components/scroll/scroll';

@Component({
  selector: 'app-home',
  imports: [ Scroll, Carousel2, Carousel, Principal, Secundaria, RouterLink, CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  selectedComponent: string = '';

  // Lista de opciones para el desplegable
  components = [
    { value: 'component1', label: 'Principal' },
    { value: 'component2', label: 'Secundaria' },
    { value: 'component3', label: 'Carousel' },
    { value: 'component4', label: 'Carousel2' },
    { value: 'component5', label: 'Scroll' }
  ];

  onComponentChange(value: string): void {
    this.selectedComponent = value;
    console.log('Componente seleccionado:', value);
  }
}


