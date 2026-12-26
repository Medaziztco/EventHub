import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ReservationsService } from '../../services/reservations.service';
import { SessionService } from '../../services/session.service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-en-tete',
  styleUrl: './en-tete.css',
  templateUrl: './en-tete.html',
})
export class EnTete {
  private session = inject(SessionService);
  private reservations = inject(ReservationsService);
  private router = inject(Router);

  utilisateur = this.session.utilisateur;
  nombreReservations = computed(() => {
    const utilisateur = this.utilisateur();
    return utilisateur
      ? this.reservations
          .reservations()
          .filter((reservation) => reservation.email === utilisateur.email).length
      : 0;
  });

  deconnecter(): void {
    this.session.deconnecter();
    this.router.navigate(['/evenements']);
  }
}
