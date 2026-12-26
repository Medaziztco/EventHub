import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ListeEvenements } from './liste-evenements';
import { Router } from '@angular/router';
import { SessionService } from '../../services/session.service';

describe('ListeEvenements', () => {
  let component: ListeEvenements;
  let fixture: ComponentFixture<ListeEvenements>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeEvenements],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ListeEvenements);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('does not increase favorites when disconnected', () => {
    const router = TestBed.inject(Router);
    const navigateSpy = vi.spyOn(router, 'navigate');

    component.toggleFavori(1);

    expect(component.nombreFavoris()).toBe(0);
    expect(navigateSpy).toHaveBeenCalledWith(['/connexion'], {
      queryParams: { retour: '/evenements' },
    });
  });

  it('increases favorites when connected', () => {
    TestBed.inject(SessionService).connecter({
      email: 'etudiant@iset.tn',
      nom: 'Ali Etudiant',
      role: 'etudiant',
    });

    component.toggleFavori(1);

    expect(component.nombreFavoris()).toBe(1);
    expect(component.estFavori(1)).toBe(true);
  });

  it('removes a favorite on the second click', () => {
    TestBed.inject(SessionService).connecter({
      email: 'etudiant@iset.tn',
      nom: 'Ali Etudiant',
      role: 'etudiant',
    });

    component.toggleFavori(1);
    component.toggleFavori(1);

    expect(component.nombreFavoris()).toBe(0);
    expect(component.estFavori(1)).toBe(false);
  });
});
