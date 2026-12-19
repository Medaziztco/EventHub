import { Routes } from '@angular/router';
import { ListeEvenements } from './pages/liste-evenements/liste-evenements';
import { authGuard } from './guards/auth-guard';
import { organisateurGuard } from './guards/organisateur-guard';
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
    },
    {
         path: 'mes-reservations',
        loadComponent: () => import('./pages/mes-reservations/mes-reservations').then(m => m.MesReservations),
        canActivate: [authGuard]
},
    {
  path: 'evenements/:id/reserver',
  loadComponent: () => import('./pages/reservation/reservation').then(m => m.Reservation),
  canActivate: [authGuard]
},
    {
        path: 'organisateur/nouveau',
        loadComponent: () => import('./pages/nouvel-evenement/nouvel-evenement').then(m => m.NouvelEvenement),
        canActivate: [organisateurGuard]
    },
    {
        path: '**',
        loadComponent: () => import('./pages/introuvable/introuvable').then(m => m.Introuvable)
    }
];
