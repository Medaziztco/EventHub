import { Injectable, signal } from '@angular/core';
import { Reservation } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class ReservationsService {
  private listeReservations = signal<Reservation[]>([]);

  reservations = this.listeReservations.asReadonly();

  ajouterReservation(reservation: Reservation): void {
    this.listeReservations.update(liste => [...liste, reservation]);
  }

  annulerReservation(id: number): void {
    this.listeReservations.update(liste =>
      liste.filter(r => r.id !== id)
    );
  }

  trouverParEmail(email: string): Reservation[] {
    return this.listeReservations().filter(r => r.email === email);
  }

  nombreReservations(): number {
    return this.listeReservations().length;
  }
}