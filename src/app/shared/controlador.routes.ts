import { Routes } from '@angular/router';
import { Controlador } from './controlador/controlador';
import { Inicio } from '../inicio/inicio/inicio';
import { Municipalidad } from '../components/municipalidad/municipalidad/municipalidad';
import { Noticias } from '../components/noticias/noticias';

export const ControladorRoutes: Routes = [
      {
        path:'',
        component: Controlador,
        children:[
            {
                path:'',
                redirectTo:'inicio',
                pathMatch:'full'
            },
            {
                path: 'inicio',
                component: Inicio,
                title: 'Inicio'
            },                          
             
             {
                path: 'municipalidad',
                component: Municipalidad,
                title: 'Municipalidad'
            }, 
            {
                path: 'noticias',
                component: Noticias,
                title: 'Noticias'
            }
        ]
    }
];
