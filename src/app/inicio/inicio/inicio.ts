import { Component } from '@angular/core';
import { ListaVideo } from "../lista-video/lista-video";
import { Carrusel } from "../carrusel/carrusel";

@Component({
  selector: 'app-inicio',
  imports: [ListaVideo, Carrusel],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss'
})
export class Inicio {


}
