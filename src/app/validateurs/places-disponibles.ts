import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const placesDisponibles =
  (placesRestantes: number): ValidatorFn =>
  (control: AbstractControl): ValidationErrors | null => {
    if (control.value === null || control.value === '') {
      return null;
    }

    const nombrePlaces = Number(control.value);
    return nombrePlaces > placesRestantes ? { placesDisponibles: { placesRestantes } } : null;
  };
