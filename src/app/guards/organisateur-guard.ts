import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { SessionService } from '../services/session.service';
export const organisateurGuard: CanActivateFn = (route, state) => {
  const session = inject(SessionService);
  const router = inject(Router);
  if (session.estOrganisateur()) {
    return true;
  }
  return router.createUrlTree(['/evenements']);
};