import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EvenementsService } from '../../services/evenements.service';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';
import { SessionService } from '../../services/session.service';
import { ReservationsService } from '../../services/reservations.service';
@Component({
  selector: 'app-detail-evenement',
  imports: [DatePipe, RouterLink, EtatPlacesPipe],
  templateUrl: './detail-evenement.html',
  styleUrl: './detail-evenement.css',
})
export class DetailEvenement {
  private service = inject(EvenementsService);
  id = input.required<string>();
  evenement = computed(() => this.service.trouverParId(Number(this.id())));
  private session = inject(SessionService);
  private reservationsService = inject(ReservationsService);

  utilisateur = this.session.utilisateur;

  dejaInscrit = computed(() => {
    const event = this.evenement();
    const user = this.utilisateur();
    if (!event || !user) {
      return false;
    }
    return this.reservationsService
      .reservations()
      .some((r) => r.evenementId === event.id && r.email === user.email);
  });
  evenementComplet = computed(() => {
    const event = this.evenement();
    return !event || event.placesReservees >= event.capacite;
  });
  evenementPasse = computed(() => {
    const event = this.evenement();
    return !event || new Date(event.date).getTime() < Date.now();
  });
}
