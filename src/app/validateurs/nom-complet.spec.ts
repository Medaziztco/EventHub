import { FormControl } from '@angular/forms';
import { nomComplet } from './nom-complet';

describe('nomComplet', () => {
  it('rejects a name with only one word', () => {
    expect(nomComplet(new FormControl('Ali'))).toEqual({ nomComplet: true });
  });

  it('accepts a name with at least two words', () => {
    expect(nomComplet(new FormControl('Ali Etudiant'))).toBeNull();
  });

  it('leaves empty values to the required validator', () => {
    expect(nomComplet(new FormControl(''))).toBeNull();
  });
});
