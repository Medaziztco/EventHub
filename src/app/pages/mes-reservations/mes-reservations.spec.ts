import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReservationsService } from '../../services/reservations.service';
import { SessionService } from '../../services/session.service';
import { MesReservations } from './mes-reservations';

describe('MesReservations', () => {
  let component: MesReservations;
  let fixture: ComponentFixture<MesReservations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MesReservations],
    }).compileComponents();

    fixture = TestBed.createComponent(MesReservations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the event title and date for the connected user reservation', () => {
    TestBed.inject(SessionService).connecter({
      email: 'etudiant@iset.tn',
      nom: 'Ali Etudiant',
      role: 'etudiant',
    });
    TestBed.inject(ReservationsService).ajouterReservation({
      id: 1,
      evenementId: 3,
      email: 'etudiant@iset.tn',
      nbPlaces: 2,
      telephone: '12345678',
      dateReservation: new Date('2026-12-01T10:00:00'),
    });
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Compétition de programmation');
    expect(text).toContain("Date de l'événement");
    expect(text).toContain('Nombre de places : 2');
  });
});
