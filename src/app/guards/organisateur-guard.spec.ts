import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { SessionService } from '../services/session.service';
import { organisateurGuard } from './organisateur-guard';

describe('organisateurGuard', () => {
  const route = {} as ActivatedRouteSnapshot;
  const state = { url: '/organisateur/nouveau' } as RouterStateSnapshot;
  let session: SessionService;
  let router: Router;

  beforeEach(() => {
    sessionStorage.removeItem('eventhub.utilisateur');
    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });
    router = TestBed.inject(Router);
  });

  it('allows organizers', () => {
    session = TestBed.inject(SessionService);
    session.connecter({ email: 'club@iset.tn', nom: 'Club', role: 'organisateur' });
    const result = TestBed.runInInjectionContext(() => organisateurGuard(route, state));

    expect(result).toBe(true);
  });

  it('sends visitors to login with the requested route', () => {
    const result = TestBed.runInInjectionContext(() => organisateurGuard(route, state));

    expect(result).toBeInstanceOf(UrlTree);
    expect(router.serializeUrl(result as UrlTree)).toBe(
      '/connexion?retour=%2Forganisateur%2Fnouveau',
    );
  });

  it('sends students back to the event list', () => {
    session = TestBed.inject(SessionService);
    session.connecter({ email: 'etudiant@iset.tn', nom: 'Etudiant', role: 'etudiant' });
    const result = TestBed.runInInjectionContext(() => organisateurGuard(route, state));

    expect(result).toBeInstanceOf(UrlTree);
    expect(router.serializeUrl(result as UrlTree)).toBe('/evenements');
  });

  it('sends restored students back to the event list', () => {
    sessionStorage.setItem(
      'eventhub.utilisateur',
      JSON.stringify({ email: 'etudiant@iset.tn', nom: 'Etudiant', role: 'etudiant' }),
    );
    session = TestBed.inject(SessionService);

    const result = TestBed.runInInjectionContext(() => organisateurGuard(route, state));

    expect(result).toBeInstanceOf(UrlTree);
    expect(router.serializeUrl(result as UrlTree)).toBe('/evenements');
  });
});
