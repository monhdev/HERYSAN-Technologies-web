import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";


@Component({
  selector: 'app-lista',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './lista.html',
  styleUrl: './lista.css'
})
export class Lista {
  valorSeleccionado: string = '';
   variableSeleccionada: any; // Variable para almacenar el valor seleccionado
  listaOpciones = [ // Lista de objetos que contendrá las opciones
    { texto: 'Opción 1', valor: 'valor1' },
    { texto: 'Opción 2', valor: 'valor2' },
    { texto: 'Opción 3', valor: 'valor3' }
  ];
}
