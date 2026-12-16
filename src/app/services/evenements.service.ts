
import { Injectable, signal } from '@angular/core';
import { Evenement } from '../models/models';
import { evenements } from '../donnees/evenements';

@Injectable({
  providedIn: 'root'
})
export class EvenementsService {
  private listeEvenements = signal<Evenement[]>(evenements);

  evenements = this.listeEvenements.asReadonly();

  trouverParId(id: number): Evenement | undefined {
    return this.listeEvenements().find(e => e.id === id);
  }

  ajouterEvenement(evenement: Evenement): void {
    this.listeEvenements.update(liste => [...liste, evenement]);
  }

  modifierPlacesReservees(id: number, nombre: number): void {
    this.listeEvenements.update(liste =>
      liste.map(e =>
        e.id === id
          ? { ...e, placesReservees: e.placesReservees + nombre }
          : e
      )
    );
  }
}
