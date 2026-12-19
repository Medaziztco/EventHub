import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SessionService } from '../../services/session.service';
import { Utilisateur } from '../../models/models';
@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css'
})
export class Connexion {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private session = inject(SessionService);
  erreur = false;
  formulaire = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', Validators.required]
  });
  connecter(): void {
    this.formulaire.markAllAsTouched();
    if (this.formulaire.invalid) {
      return;
    }
    const { email, motDePasse } = this.formulaire.getRawValue();
    let utilisateur: Utilisateur | null = null;
    if (email === 'etudiant@iset.tn' && motDePasse === 'etudiant123') {
      utilisateur = {
        email: 'etudiant@iset.tn',
        nom: 'Etudiant',
        role: 'etudiant'
      };
    } else if (email === 'club@iset.tn' && motDePasse === 'club123') {
      utilisateur = {
        email: 'club@iset.tn',
        nom: 'Club',
        role: 'organisateur'
      };
    }
    if (utilisateur) {
      this.session.connecter(utilisateur);
      console.log('Utilisateur connecté:', utilisateur);
console.log('Est organisateur:', this.session.estOrganisateur());
      this.erreur = false;
      const retour = this.route.snapshot.queryParamMap.get('retour') || '/evenements';
      this.router.navigateByUrl(retour);
    } else {
      this.erreur = true;
    }
  }
}
