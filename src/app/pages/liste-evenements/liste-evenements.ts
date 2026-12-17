import { Component, inject } from'@angular/core';
import { EvenementsService }from'../../services/evenements.service';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-liste-evenements',
  imports: [DatePipe, RouterLink],
  templateUrl: './liste-evenements.html',
  styleUrl: './liste-evenements.css'
})
export class ListeEvenements {
  private service=inject(EvenementsService);
  evenements=this.service.evenements;
}
