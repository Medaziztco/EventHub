import { FormControl } from '@angular/forms';
import { placesDisponibles } from './places-disponibles';

describe('placesDisponibles', () => {
  it('rejects a reservation larger than the remaining capacity', () => {
    expect(placesDisponibles(1)(new FormControl(2))).toEqual({
      placesDisponibles: { placesRestantes: 1 },
    });
  });

  it('accepts a reservation equal to the remaining capacity', () => {
    expect(placesDisponibles(2)(new FormControl(2))).toBeNull();
  });

  it('leaves empty values to the required validator', () => {
    expect(placesDisponibles(2)(new FormControl(''))).toBeNull();
  });
});
