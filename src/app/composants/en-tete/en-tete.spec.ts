import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ReservationsService } from '../../services/reservations.service';
import { SessionService } from '../../services/session.service';
import { EnTete } from './en-tete';

describe('EnTete', () => {
  let component: EnTete;
  let fixture: ComponentFixture<EnTete>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnTete],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(EnTete);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows connection controls according to the current user', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Connexion');
    expect(compiled.textContent).not.toContain('Nouvel événement');

    TestBed.inject(SessionService).connecter({
      email: 'club@iset.tn',
      nom: 'Club',
      role: 'organisateur',
    });
    fixture.detectChanges();

    expect(compiled.textContent).toContain('Club');
    expect(compiled.textContent).toContain('Nouvel événement');
    expect(compiled.textContent).toContain('Mes réservations (0)');
    expect(compiled.textContent).toContain('Déconnexion');
  });

  it('counts only the connected user reservations', () => {
    const session = TestBed.inject(SessionService);
    const reservations = TestBed.inject(ReservationsService);
    session.connecter({ email: 'etudiant@iset.tn', nom: 'Ali Etudiant', role: 'etudiant' });
    reservations.ajouterReservation({
      id: 1,
      evenementId: 1,
      email: 'etudiant@iset.tn',
      nbPlaces: 1,
      telephone: '12345678',
      dateReservation: new Date(),
    });
    reservations.ajouterReservation({
      id: 2,
      evenementId: 2,
      email: 'autre@iset.tn',
      nbPlaces: 1,
      telephone: '12345678',
      dateReservation: new Date(),
    });

    expect(component.nombreReservations()).toBe(1);
  });
});
