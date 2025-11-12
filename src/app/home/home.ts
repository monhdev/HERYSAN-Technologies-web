import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Principal } from "../components/principal/principal";
import { Secundaria } from "../components/secundaria/secundaria"
import { RouterLink } from "@angular/router";
import { Carousel } from '../components/carousel/carousel';

@Component({
  selector: 'app-home',
  imports: [ Carousel, Principal, Secundaria, RouterLink, CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  selectedComponent: string = '';

  // Lista de opciones para el desplegable
  components = [
    { value: 'component1', label: 'Principal' },
    { value: 'component2', label: 'Secundaria' },
    { value: 'component3', label: 'Carousel' }
  ];

  onComponentChange(value: string): void {
    this.selectedComponent = value;
    console.log('Componente seleccionado:', value);
  }
}


