import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { evenements } from '../../donnees/evenements';
import { CarteEvenement } from './carte-evenement';

describe('CarteEvenement', () => {
  let component: CarteEvenement;
  let fixture: ComponentFixture<CarteEvenement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarteEvenement],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CarteEvenement);
    fixture.componentRef.setInput('evenement', evenements[0]);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('displays whether the event is free or paid', () => {
    fixture.componentRef.setInput('evenement', evenements[3]);
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Payant');
  });
});
