import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, provideRouter, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { SessionService } from '../services/session.service';
import { organisateurGuard } from './organisateur-guard';

describe('organisateurGuard', () => {
  const route = {} as ActivatedRouteSnapshot;
  const state = { url: '/organisateur/nouveau' } as RouterStateSnapshot;
  let session: SessionService;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])]
    });
    session = TestBed.inject(SessionService);
    router = TestBed.inject(Router);
  });

  it('allows organizers', () => {
    session.connecter({ email: 'club@iset.tn', nom: 'Club', role: 'organisateur' });
    const result = TestBed.runInInjectionContext(() => organisateurGuard(route, state));

    expect(result).toBe(true);
  });

  it('sends visitors to login with the requested route', () => {
    const result = TestBed.runInInjectionContext(() => organisateurGuard(route, state));

    expect(result).toBeInstanceOf(UrlTree);
    expect(router.serializeUrl(result as UrlTree)).toBe(
      '/connexion?retour=%2Forganisateur%2Fnouveau'
    );
  });

  it('sends students back to the event list', () => {
    session.connecter({ email: 'etudiant@iset.tn', nom: 'Etudiant', role: 'etudiant' });
    const result = TestBed.runInInjectionContext(() => organisateurGuard(route, state));

    expect(result).toBeInstanceOf(UrlTree);
    expect(router.serializeUrl(result as UrlTree)).toBe('/evenements');
  });
});
