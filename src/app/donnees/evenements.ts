import { Evenement } from '../models/models';

export const evenements: Evenement[] = [
  {
    id: 1,

    titre: 'Initiation à la robotique',

    description: 'Un atelier pratique pour découvrir la robotique.',

    categorie: 'atelier',

    club: 'Club Robotique',

    date: new Date('2026-12-20T14:00:00'),

    lieu: 'ISET Radès',

    capacite: 30,

    placesReservees: 20,

    gratuit: true,
  },

  {
    id: 2,

    titre: 'Conférence sur l’intelligence artificielle',

    description: 'Une conférence sur les nouvelles technologies.',

    categorie: 'conference',

    club: 'Club Informatique',

    date: new Date('2026-12-22T10:00:00'),

    lieu: 'Amphithéâtre ISET Radès',

    capacite: 100,

    placesReservees: 100,

    gratuit: true,
  },

  {
    id: 3,

    titre: 'Compétition de programmation',

    description: 'Une compétition entre étudiants.',

    categorie: 'competition',

    club: 'Club Informatique',

    date: new Date('2026-12-25T09:00:00'),

    lieu: 'Salle informatique',

    capacite: 40,

    placesReservees: 39,

    gratuit: true,
  },

  {
    id: 4,

    titre: 'Sortie à Sidi Bou Said',

    description: 'Une sortie culturelle entre étudiants.',

    categorie: 'sortie',

    club: 'Club Culturel',

    date: new Date('2026-12-28T08:00:00'),

    lieu: 'Sidi Bou Said',

    capacite: 25,

    placesReservees: 10,

    gratuit: false,
  },

  {
    id: 5,

    titre: 'Atelier développement web',

    description: 'Découverte du développement avec Angular.',

    categorie: 'atelier',

    club: 'Club Informatique',

    date: new Date('2026-12-30T13:00:00'),

    lieu: 'Laboratoire informatique',

    capacite: 20,

    placesReservees: 5,

    gratuit: true,
  },

  {
    id: 6,

    titre: 'Conférence cybersécurité',

    description: 'Introduction aux principes de cybersécurité.',

    categorie: 'conference',

    club: 'Club Cyber Security',

    date: new Date('2027-01-05T11:00:00'),

    lieu: 'ISET Radès',

    capacite: 80,

    placesReservees: 30,

    gratuit: false,
  },

  {
    id: 7,

    titre: 'Tournoi de jeux vidéo',

    description: 'Un tournoi gaming entre les étudiants.',

    categorie: 'competition',

    club: 'Club Gaming',

    date: new Date('2026-11-15T14:00:00'),

    lieu: 'Salle polyvalente',

    capacite: 50,

    placesReservees: 35,

    gratuit: true,
  },

  {
    id: 8,

    titre: 'Sortie à Hammamet',

    description: 'Une journée de découverte à Hammamet.',

    categorie: 'sortie',

    club: 'Club Culturel',

    date: new Date('2027-01-10T07:00:00'),

    lieu: 'Hammamet',

    capacite: 30,

    placesReservees: 15,

    gratuit: false,
  },
  {
    id: 9,
    titre: 'Journée de nettoyage du campus',
    description: 'Une journée collective pour nettoyer et embellir les espaces du campus.',
    categorie: 'sortie',
    club: 'Club Environnement',
    date: new Date('2027-01-18T09:00:00'),
    lieu: 'Campus ISET Radès',
    capacite: 40,
    placesReservees: 28,
    gratuit: true,
  },
  {
    id: 10,
    titre: 'Atelier photographie mobile',
    description:
      'Un atelier pratique pour apprendre les bases de la photographie avec un téléphone.',
    categorie: 'atelier',
    club: 'Club Culturel',
    date: new Date('2027-01-26T14:00:00'),
    lieu: 'Maison des étudiants',
    capacite: 25,
    placesReservees: 21,
    gratuit: true,
  },
];
