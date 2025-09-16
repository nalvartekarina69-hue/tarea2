import { Component } from '@angular/core';

@Component({
  selector: 'app-carrusel',
  imports: [],
  templateUrl: './carrusel.html',
  styleUrl: './carrusel.scss'
})
export class Carrusel {
lista=[
  {
    imagen:'ico_publicidad.png',
    titulo:'Elementos de publicidad Exterior'
  },
  {
    imagen:'deporte.png',
    titulo:'Talleres deportivos 2025'
  },
  {
    imagen:'Tributos-muni',
    titulo:'Tributos Municipales'
  },
  {
    imagen:'skyline',
    titulo:'Licencia de Edificación'
  }
]
}
