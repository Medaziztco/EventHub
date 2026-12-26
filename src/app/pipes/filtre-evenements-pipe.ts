import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../models/models';
@Pipe({
  name: 'filtreEvenements',
  standalone: true,
  pure: true,
})
export class FiltreEvenementsPipe implements PipeTransform {
  transform(evenements: Evenement[], recherche: string, categorie: string): Evenement[] {
    return evenements.filter((e) => {
      const correspondRecherche =
        !recherche ||
        e.titre.toLowerCase().includes(recherche.toLowerCase()) ||
        e.club.toLowerCase().includes(recherche.toLowerCase());
      const correspondCategorie = !categorie || e.categorie === categorie;
      return correspondRecherche && correspondCategorie;
    });
  }
}
