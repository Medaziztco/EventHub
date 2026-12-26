import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DetailEvenement } from './detail-evenement';

describe('DetailEvenement', () => {
  let component: DetailEvenement;
  let fixture: ComponentFixture<DetailEvenement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailEvenement],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailEvenement);
    fixture.componentRef.setInput('id', '1');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
