import { Component } from '@angular/core';
import { MaterialModule } from '../../Material/material-module';
import { RouterLink } from '@angular/router';
type listaNav={
  titulo: string,
  ruta?:string,
  listaRuta?:string[],
}

type listaTop={
  titulo?: string,
  icono?: string
}

@Component({
  selector: 'app-navbar',
  imports: [MaterialModule, RouterLink,],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {
  
  listaTop:listaTop[]=[
    {
      titulo:'Webmail',
      icono:'mail'
    },
    {
      titulo:'Intranet',
      icono:'computer'
    },
    {
      icono:'close'
    },
    {
      icono:'youtube_activity'
    },
    {
      icono:'camera'
    }
  ]

  listaNav:listaNav[]=[
    {
      titulo: 'Inicio',
      ruta:'inicio'
    },
    {
      titulo:'Municipalidad',
      ruta:'municipalidad',
      listaRuta:['Alcalde','Consejo MUnicipal','Misión y Visión','Sedes','Organización','Agenda','Funcionarios','Registro de visitas']
    },
    {
      titulo:'Gestión',
      ruta:'gestion'
    },
    {
      titulo:'Noticias',
      ruta:'noticias'
    },
    {
      titulo: 'Servicios en Línea',
      ruta:'servicios-linea',
      listaRuta:['Consulta de estado de expedientes','Mesa de partes Virtual','Directorio Telefonico',
        'Documentos Firmados Digitalmente','Formulario virtual de Denuncias Ambientales'
      ]
    },
    {
      titulo: 'Pagos en línea',
      ruta:'pagos'
    }
  ]
}
