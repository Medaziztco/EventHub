import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EvenementsService } from '../../services/evenements.service';
import { SessionService } from '../../services/session.service';
import { Evenement } from '../../models/models';
import { ReservationsService } from '../../services/reservations.service';
import { Reservation as ReservationModel } from '../../models/models';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  imports: [DatePipe, ReactiveFormsModule],
  templateUrl: './reservation.html',
})
export class Reservation implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private service = inject(EvenementsService);
  private session = inject(SessionService);
  private reservationsService = inject(ReservationsService);
  private fb = inject(FormBuilder);
  evenement: Evenement | undefined;
  formulaire = this.fb.nonNullable.group({
    nomComplet: [this.session.utilisateur()?.nom ?? '', [Validators.required, nomComplet]],
    telephone: ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
    nbPlaces: [
      1,
      [Validators.required, Validators.min(1), Validators.max(4), Validators.pattern(/^\d+$/)],
    ],
    accepterReglement: [false, Validators.requiredTrue],
  });

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.evenement = this.service.trouverParId(id);
    if (this.evenement) {
      const placesRestantes = this.evenement.capacite - this.evenement.placesReservees;
      this.formulaire.controls.nbPlaces.addValidators(placesDisponibles(placesRestantes));
      this.formulaire.controls.nbPlaces.updateValueAndValidity();
    }
  }

  reservationConfirmee = false;
  confirmerReservation(): void {
    if (this.formulaire.invalid || !this.evenement) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const utilisateur = this.session.utilisateur();
    if (!utilisateur) {
      return;
    }

    const valeurs = this.formulaire.getRawValue();
    const reservation: ReservationModel = {
      id: Date.now(),
      evenementId: this.evenement.id,
      email: utilisateur.email,
      nbPlaces: valeurs.nbPlaces,
      telephone: valeurs.telephone,
      dateReservation: new Date(),
    };
    this.reservationsService.ajouterReservation(reservation);
    this.service.modifierPlacesReservees(this.evenement.id, valeurs.nbPlaces);
    this.reservationConfirmee = true;
  }

  allerMesReservations(): void {
    this.router.navigate(['/mes-reservations']);
  }
}
