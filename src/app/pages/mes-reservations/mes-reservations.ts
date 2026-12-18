import { Component, inject } from '@angular/core';
import { SessionService } from '../../services/session.service';
import { ReservationsService } from '../../services/reservations.service';
import{DatePipe}from'@angular/common';
import { EvenementsService } from '../../services/evenements.service';
@Component({
  selector: 'app-mes-reservations',
  imports: [DatePipe],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css'
})
export class MesReservations {
  private session = inject(SessionService);
  private service = inject(ReservationsService);
  reservations = this.service.reservations;
  utilisateur = this.session.utilisateur;
  private serviceEvenements = inject(EvenementsService);
  annuler(id: number, evenementId: number, nbPlaces: number): void {
  this.service.annulerReservation(id);
  this.serviceEvenements.modifierPlacesReservees(evenementId, -nbPlaces);
}
}