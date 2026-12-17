import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../models/models';

@Pipe({
  name: 'triEvenements',
  standalone: true,
  pure: true
})
export class TriEvenementsPipe implements PipeTransform {
  transform(evenements: Evenement[], critere: string): Evenement[] {
    const liste = [...evenements];
    if (critere === 'dateAsc') {
      return liste.sort((a, b) =>
        new Date(a.date).getTime() - new Date(b.date).getTime()
      );
    }
    if (critere === 'dateDesc') {
      return liste.sort((a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
    }
    if (critere === 'places') {
      return liste.sort((a, b) =>
        (b.capacite - b.placesReservees) -
        (a.capacite - a.placesReservees)
      );
    }
    return liste;
  }
}