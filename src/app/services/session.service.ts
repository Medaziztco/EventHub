
import { Injectable, signal } from '@angular/core';
import { Utilisateur } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class SessionService {
  private utilisateurActuel = signal<Utilisateur | null>(null);

  utilisateur = this.utilisateurActuel.asReadonly();

  connecter(utilisateur: Utilisateur): void {
    this.utilisateurActuel.set(utilisateur);
  }

  deconnecter(): void {
    this.utilisateurActuel.set(null);
  }

  estConnecte(): boolean {
    return this.utilisateurActuel() !== null;
  }

  estOrganisateur(): boolean {
    return this.utilisateurActuel()?.role === 'organisateur';
  }
}
