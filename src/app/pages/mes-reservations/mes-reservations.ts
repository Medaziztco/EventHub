import { Component, computed, inject } from '@angular/core';
import { SessionService } from '../../services/session.service';
import { ReservationsService } from '../../services/reservations.service';
import { DatePipe } from '@angular/common';
import { EvenementsService } from '../../services/evenements.service';

@Component({
  selector: 'app-mes-reservations',
  imports: [DatePipe],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css',
})
export class MesReservations {
  private session = inject(SessionService);
  private reservationsService = inject(ReservationsService);
  private evenementsService = inject(EvenementsService);

  utilisateur = this.session.utilisateur;
  reservationsUtilisateur = computed(() => {
    const utilisateur = this.utilisateur();
    if (!utilisateur) {
      return [];
    }

    const evenements = this.evenementsService.evenements();
    return this.reservationsService
      .reservations()
      .filter((reservation) => reservation.email === utilisateur.email)
      .map((reservation) => ({
        reservation,
        evenement: evenements.find((evenement) => evenement.id === reservation.evenementId),
      }));
  });

  annuler(id: number, evenementId: number, nbPlaces: number): void {
    this.reservationsService.annulerReservation(id);
    this.evenementsService.modifierPlacesReservees(evenementId, -nbPlaces);
  }
}
