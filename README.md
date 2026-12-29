# EventHub
Réalisé par Hana Abidi.
Application Angular qui présente les événements d’une association étudiante. Données locales, sans API.

## Versions
Angular 21, TypeScript 5.9, Node.js 22 (compléter avec le résultat de `ng version`).

## Installation et lancement
    npm install
    npm start
Puis ouvrir http://localhost:4200

## Composants
- Header : titre et menu de navigation.
- EventList : affiche la liste, le filtre et le compteur de favoris.
- EventCard : présente un événement et signale le clic sur le bouton favori.
- EventDetails : affiche l’événement correspondant à l’identifiant de la route.
- About : présentation, chargée en lazy loading.
- NotFound : message pour une URL inconnue.

## Fonctionnalités
Liste, filtre par catégorie, favoris avec compteur, détail, redirection, page 404, lazy loading, affichage adapté au téléphone.

## Captures d’écran
![Liste](captures/liste.png)
![Détail](captures/detail.png)
