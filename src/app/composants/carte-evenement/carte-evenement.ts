import { Component, input,output } from '@angular/core';
import { Evenement } from '../../models/models';
import{DatePipe}from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-carte-evenement',
  imports: [DatePipe, RouterLink],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css'
})
export class CarteEvenement {
  evenement = input.required<Evenement>();
  estTermine(): boolean {
  return new Date(this.evenement().date).getTime() < Date.now();
}
  favori = output<void>();
}