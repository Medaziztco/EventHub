import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Categorie, Evenement } from '../../models/models';
import { EvenementsService } from '../../services/evenements.service';
import { SessionService } from '../../services/session.service';
import { dateFuture } from '../../validateurs/date-future';

const entierPositif: ValidatorFn = (control) =>
  Number.isInteger(Number(control.value)) ? null : { entier: true };

@Component({
  selector: 'app-nouvel-evenement',
  imports: [ReactiveFormsModule],
  templateUrl: './nouvel-evenement.html',
  styleUrl: './nouvel-evenement.css',
})
export class NouvelEvenement {
  private formulaireBuilder = inject(FormBuilder);
  private router = inject(Router);
  private evenementsService = inject(EvenementsService);
  private session = inject(SessionService);
  categories: Categorie[] = ['atelier', 'conference', 'competition', 'sortie'];
  formulaire = this.formulaireBuilder.nonNullable.group({
    titre: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(60)]],
    description: ['', [Validators.required, Validators.minLength(20)]],
    categorie: this.formulaireBuilder.control<Categorie | ''>('', Validators.required),
    club: [this.session.utilisateur()?.nom ?? '', Validators.required],
    lieu: ['', Validators.required],
    date: ['', [Validators.required, dateFuture]],
    capacite: [5, [Validators.required, Validators.min(5), entierPositif]],
    gratuit: [false],
  });
  publier(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }
    const valeurs = this.formulaire.getRawValue();
    if (!valeurs.categorie) {
      this.formulaire.markAllAsTouched();
      return;
    }
    const nouvelEvenement: Evenement = {
      id: Math.max(0, ...this.evenementsService.evenements().map((evenement) => evenement.id)) + 1,
      titre: valeurs.titre.trim(),
      description: valeurs.description.trim(),
      categorie: valeurs.categorie,
      club: valeurs.club.trim(),
      lieu: valeurs.lieu.trim(),
      date: new Date(valeurs.date),
      capacite: valeurs.capacite,
      placesReservees: 0,
      gratuit: valeurs.gratuit,
    };

    this.evenementsService.ajouterEvenement(nouvelEvenement);
    this.router.navigate(['/evenements', nouvelEvenement.id]);
  }
}
