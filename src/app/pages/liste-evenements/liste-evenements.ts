import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EvenementsService } from '../../services/evenements.service';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements-pipe';
import { TriEvenementsPipe } from '../../pipes/tri-evenements-pipe';
import { SessionService } from '../../services/session.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-liste-evenements',
  imports: [CarteEvenement, FormsModule, FiltreEvenementsPipe, TriEvenementsPipe],
  templateUrl: './liste-evenements.html',
  styleUrl: './liste-evenements.css',
})
export class ListeEvenements {
  private service = inject(EvenementsService);
  private session = inject(SessionService);
  private router = inject(Router);
  evenements = this.service.evenements;
  nombreFavoris = signal(0);
  favoris = signal<Set<number>>(new Set());

  estFavori(evenementId: number): boolean {
    return this.favoris().has(evenementId);
  }

  toggleFavori(evenementId: number): void {
    if (!this.session.estConnecte()) {
      this.router.navigate(['/connexion'], {
        queryParams: { retour: '/evenements' },
      });
      return;
    }
    const favoris = new Set(this.favoris());
    if (favoris.has(evenementId)) {
      favoris.delete(evenementId);
      this.nombreFavoris.update((nombre) => Math.max(0, nombre - 1));
    } else {
      favoris.add(evenementId);
      this.nombreFavoris.update((nombre) => nombre + 1);
    }
    this.favoris.set(favoris);
  }
  recherche = '';
  categorieSelectionnee = '';
  triSelectionne = '';
}
