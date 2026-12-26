import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Reservation } from './reservation';

describe('Reservation', () => {
  let component: Reservation;
  let fixture: ComponentFixture<Reservation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reservation],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Reservation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('rejects fractional seat counts', () => {
    component.formulaire.controls.nbPlaces.setValue(1.5);

    expect(component.formulaire.controls.nbPlaces.hasError('pattern')).toBe(true);
  });
});
