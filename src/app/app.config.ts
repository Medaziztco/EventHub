import { ApplicationConfig, provideBrowserGlobalErrorListeners,inject } from '@angular/core';
import { provideRouter, withComponentInputBinding, CanActivateFn, Router } from '@angular/router';
import { routes } from './app.routes';
import { SessionService } from './services/session.service';
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding())
  ]
};
export const authGuard: CanActivateFn = (route, state) => {
  const session = inject(SessionService);
  const router = inject(Router);
  if (session.estConnecte()) {
    return true;
  }
  return router.createUrlTree(['/connexion'], {
    queryParams: { retour: state.url }
  });
};
