import { FormControl } from '@angular/forms';
import { dateFuture } from './date-future';

describe('dateFuture', () => {
  it('rejects a past date', () => {
    expect(dateFuture(new FormControl('2000-01-01T10:00'))).toEqual({ dateFuture: true });
  });

  it('accepts a future date', () => {
    const future = new Date(Date.now() + 60_000);
    const localDate = new Date(future.getTime() - future.getTimezoneOffset() * 60_000)
      .toISOString()
      .slice(0, 16);

    expect(dateFuture(new FormControl(localDate))).toBeNull();
  });

  it('leaves empty values to the required validator', () => {
    expect(dateFuture(new FormControl(''))).toBeNull();
  });
});
