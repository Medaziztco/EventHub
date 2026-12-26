# EventHub

Application Angular 22 de consultation et de réservation des événements des clubs étudiants.

## Installation et lancement

Prérequis : Node.js et npm compatibles avec Angular CLI 22.

```bash
npm install
npm start
```

L'application est disponible à l'adresse `http://localhost:4200`.

## Comptes de démonstration

| E-mail             | Mot de passe  | Rôle         |
| ------------------ | ------------- | ------------ |
| `etudiant@iset.tn` | `etudiant123` | Étudiant     |
| `club@iset.tn`     | `club123`     | Organisateur |

## Tests et build

```bash
npm test -- --watch=false
npm run build
```

## État des exigences fonctionnelles

| Exigence                                            | État                    |
| --------------------------------------------------- | ----------------------- |
| EF-01 — Structure générale et navigation            | Réalisée                |
| EF-02 — Liste et cartes d'événements                | Réalisée                |
| EF-03 — Recherche, filtres, tri et état des places  | Réalisée                |
| EF-04 — Détail d'un événement                       | Réalisée                |
| EF-05 — Connexion et protection des routes          | Réalisée                |
| EF-06 — Réservation de places                       | Réalisée                |
| EF-07 — Consultation et annulation des réservations | Réalisée                |
| EF-08 — Création d'un événement par un organisateur | Réalisée                |
| EF-09 — Page introuvable                            | Réalisée                |
| EF-10 — Bonus                                       | Aucun bonus sélectionné |

## Captures d'écran

- [Liste des événements](docs/liste-evenements.png)
- [Détail d'un événement](docs/detail-evenement.png)
- [Formulaire de réservation](docs/reservation.png)
- [Création d'un événement](docs/nouvel-evenement.png)

## Difficultés rencontrées

- Le partage des événements et des réservations entre les pages est géré par des services racine avec des signals, sans backend.
- La protection des pages nécessite de distinguer les visiteurs, les étudiants et les organisateurs, tout en conservant la destination demandée après connexion.

## Limites connues

L'authentification est simulée côté client. Les utilisateurs, événements créés et réservations sont conservés dans les services en mémoire et sont réinitialisés après un rechargement complet de l'application. Aucun serveur ni persistance `localStorage` n'est configuré.
