import { Routes } from '@angular/router';

export const routes: Routes = [
     {
        path:'',
        redirectTo: 'menu',
        pathMatch: 'full'
    },
    {
        path:'menu',
        loadChildren: ()=>
            import('./shared/controlador.routes').then((m)=>m.ControladorRoutes),
    },
    {
        path: '**',
        pathMatch: 'full',
        redirectTo: 'menu'
    },
    
];
