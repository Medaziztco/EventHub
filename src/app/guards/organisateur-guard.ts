import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { SessionService } from '../services/session.service';
export const organisateurGuard: CanActivateFn = (route, state) => {
  const session = inject(SessionService);
  const router = inject(Router);
  console.log('Guard exécuté');
  console.log('Utilisateur:', session.utilisateur());
  console.log('Organisateur:', session.estOrganisateur());
  if (session.estOrganisateur()) {
    return true;
  }
  if (!session.estConnecte()) {
    return router.createUrlTree(['/connexion'], {
      queryParams: { retour: state.url }
    });
  }
  return router.createUrlTree(['/evenements']);

};