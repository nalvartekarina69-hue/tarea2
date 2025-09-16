import { Component } from '@angular/core';
import { MaterialModule } from '../../Material/material-module';

@Component({
  selector: 'app-noticias',
  imports: [MaterialModule],
  templateUrl: './noticias.html',
  styleUrl: './noticias.scss'
})
export class Noticias {
listaNoticia=[
  {
    titulo:'La Victoria ya tiene 29 parques remozados',
    fecha: new Date(2025-8-21),
    resumen:'Con esta intervención, se beneficiarán a 1200 vecinos de la zona 30',
    imagen: 'ss.jpeg'
  },{
    titulo:'La Victoria ya tiene 29 parques remozados',
    fecha: new Date(2025-8-21),
    resumen:'Con esta intervención, se beneficiarán a 1200 vecinos de la zona 30',
    imagen: 'ss.jpeg'
  },
{
    titulo:'La Victoria ya tiene 29 parques remozados',
    fecha: new Date(2025-8-21),
    resumen:'Con esta intervención, se beneficiarán a 1200 vecinos de la zona 30',
    imagen: 'ss.jpeg'
  },
{
    titulo:'La Victoria ya tiene 29 parques remozados',
    fecha: new Date(2025-8-21),
    resumen:'Con esta intervención, se beneficiarán a 1200 vecinos de la zona 30',
    imagen: 'ss.jpeg'
  },
{
    titulo:'La Victoria ya tiene 29 parques remozados',
    fecha: new Date(2025-8-21),
    resumen:'Con esta intervención, se beneficiarán a 1200 vecinos de la zona 30',
    imagen: 'ss.jpeg'
  },
{
    titulo:'La Victoria ya tiene 29 parques remozados',
    fecha: new Date(2025-8-21),
    resumen:'Con esta intervención, se beneficiarán a 1200 vecinos de la zona 30',
    imagen: 'ss.jpeg'
  },
{
    titulo:'La Victoria ya tiene 29 parques remozados',
    fecha: new Date(2025-8-21),
    resumen:'Con esta intervención, se beneficiarán a 1200 vecinos de la zona 30',
    imagen: 'ss.jpeg'
  },


]
}
