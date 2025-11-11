import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Principal } from "../components/principal/principal";
import { Secundaria } from "../components/secundaria/secundaria"
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [ Principal, Secundaria, RouterLink, CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  selectedComponent: string = '';

  // Lista de opciones para el desplegable
  components = [
    { value: 'component1', label: 'Principal' },
    { value: 'component2', label: 'Secundaria' }
  ];

  onComponentChange(value: string): void {
    this.selectedComponent = value;
    console.log('Componente seleccionado:', value);
  }
}


