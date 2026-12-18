import { Routes } from '@angular/router';
import { ListeEvenements } from './pages/liste-evenements/liste-evenements';
export const routes: Routes = [
    {
        path:'',
        redirectTo:'evenements',
        pathMatch:'full'    
    },
    {
           path: 'evenements',
            component: ListeEvenements
    },
    {
        path: 'evenements/:id',
        loadComponent:()=>import('./pages/detail-evenement/detail-evenement').then(m=>m.DetailEvenement)
    },
    {
        path: 'connexion',
        loadComponent: () => import('./pages/connexion/connexion').then(m => m.Connexion)
    }

];
