import { Component } from '@angular/core';
import { DomSanitizer,SafeResourceUrl } from '@angular/platform-browser';
import { MaterialModule } from '../../Material/material-module';

@Component({
  selector: 'app-lista-video',
  imports: [MaterialModule],
  templateUrl: './lista-video.html',
  styleUrl: './lista-video.scss'
})
export class ListaVideo {

  constructor(private sanitizer: DomSanitizer) {}

  transform(url: string, type: string): SafeResourceUrl {
    switch (type) {
      case 'resourceUrl':
        return this.sanitizer.bypassSecurityTrustResourceUrl(url);
      default:
        throw new Error(`Invalid safe type specified: ${type}`);
    }
  }

listVideo=[
  {
    titulo:'¡Felices fiestas patrias 2025!',
    url:'https://youtu.be/u_T5nxP3YSU'
  },
  {
    titulo:'El Chema Salcedo entrevista a nuestro alcalde Rubén Cano',
    url:'https://youtu.be/embed/u_T5nxP3YSU'
  },
  {
    titulo:'PRIMERA PIEDRA PASAJE ESPINOSA',
    url:'https://youtu.be/embed/Su-kdywndlY'
  },
  {
    titulo:'Día del Emoliente',
    url:'https://youtu.be/embed/9WBwQhqllwA'
  },
  {
    titulo:'Operativo de limpieza en la Av. Aviación',
    url:'https://youtu.be/embed/RwNARM-vSnY'
  },
  {
    titulo:'Recuperación de veredas y pistas en el jirón Abtao',
    url:'https://youtu.be/embed/k2xNXv6I_HY'
  },
  {
    titulo:'Toda nuestra solidaridad con Rolando Valdiviezo',
    url:'https://youtu.be/embed/TbnGopMtAUM'
  }
]
}
