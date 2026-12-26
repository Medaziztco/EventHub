import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const nomComplet: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const nom = String(control.value ?? '').trim();
  if (!nom) {
    return null;
  }

  return nom.split(/\s+/).length >= 2 ? null : { nomComplet: true };
};
