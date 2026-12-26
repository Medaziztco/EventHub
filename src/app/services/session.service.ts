import { Injectable, signal } from '@angular/core';
import { Utilisateur } from '../models/models';

@Injectable({
  providedIn: 'root',
})
export class SessionService {
  private readonly cleStockage = 'eventhub.utilisateur';
  private utilisateurActuel = signal<Utilisateur | null>(this.lireUtilisateur());

  utilisateur = this.utilisateurActuel.asReadonly();

  connecter(utilisateur: Utilisateur): void {
    this.utilisateurActuel.set(utilisateur);
    sessionStorage.setItem(this.cleStockage, JSON.stringify(utilisateur));
  }

  deconnecter(): void {
    this.utilisateurActuel.set(null);
    sessionStorage.removeItem(this.cleStockage);
  }

  estConnecte(): boolean {
    return this.utilisateurActuel() !== null;
  }

  estOrganisateur(): boolean {
    return this.utilisateurActuel()?.role === 'organisateur';
  }

  private lireUtilisateur(): Utilisateur | null {
    const valeur = sessionStorage.getItem(this.cleStockage);
    if (!valeur) {
      return null;
    }

    try {
      const utilisateur: unknown = JSON.parse(valeur);
      if (
        typeof utilisateur === 'object' &&
        utilisateur !== null &&
        'email' in utilisateur &&
        typeof utilisateur.email === 'string' &&
        'nom' in utilisateur &&
        typeof utilisateur.nom === 'string' &&
        'role' in utilisateur &&
        (utilisateur.role === 'etudiant' || utilisateur.role === 'organisateur')
      ) {
        return {
          email: utilisateur.email,
          nom: utilisateur.nom,
          role: utilisateur.role,
        };
      }
    } catch (error) {
      console.warn('Impossible de restaurer la session utilisateur.', error);
    }

    sessionStorage.removeItem(this.cleStockage);
    return null;
  }
}
