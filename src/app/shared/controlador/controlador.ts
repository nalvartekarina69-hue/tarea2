import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MaterialModule } from '../../Material/material-module';
@Component({
  selector: 'app-controlador',
  imports: [RouterOutlet, MaterialModule],
  templateUrl: './controlador.html',
  styleUrl: './controlador.scss'
})
export class Controlador {

}
