import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
export const dateFuture: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  if (!control.value) {
    return null;
  }
  const date = new Date(control.value).getTime();
  if (Number.isNaN(date) || date <= Date.now()) {
    return { dateFuture: true };
  }

  return null;
};
