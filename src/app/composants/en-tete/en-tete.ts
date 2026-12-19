import { Component, inject } from '@angular/core';
import { RouterLink,RouterLinkActive } from '@angular/router';
import { SessionService } from '../../services/session.service';
@Component({
  imports: [RouterLink,RouterLinkActive],
  selector: 'app-en-tete',
  styleUrl: './en-tete.css',
  templateUrl: './en-tete.html',
})
export class EnTete {
  utilisateur = inject(SessionService).utilisateur;
}
