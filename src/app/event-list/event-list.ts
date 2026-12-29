import { Component, computed, inject, signal } from '@angular/core';
import { EventCard } from '../event-card/event-card';
import { EventItem } from '../models/event-item';
import { FavoriteService } from '../services/favorite-service';

export const EVENTS: EventItem[] = [
  { id: 1, title: 'Atelier TypeScript', category: 'Atelier', date: '2027-01-15', place: 'Campus', price: 0, imageUrl: 'images/1.svg', description: 'Découverte des types, interfaces et classes en TypeScript.' },
  { id: 2, title: 'Conférence sur l’IA', category: 'Conférence', date: '2027-01-22', place: 'Amphi A', price: 10, imageUrl: 'images/2.svg', description: 'Les usages de l’intelligence artificielle dans les études et le travail.' },
  { id: 3, title: 'Rencontre alumni', category: 'Rencontre', date: '2027-02-05', place: 'Salle polyvalente', price: 0, imageUrl: 'images/3.svg', description: 'Échanger avec d’anciens étudiants sur leur parcours.' },
  { id: 4, title: 'Hackathon étudiant', category: 'Compétition', date: '2027-02-19', place: 'Laboratoire 3', price: 15, imageUrl: 'images/4.svg', description: 'Vingt-quatre heures pour construire un prototype en équipe.' },
  { id: 5, title: 'Atelier Git', category: 'Atelier', date: '2027-03-04', place: 'Laboratoire 1', price: 5, imageUrl: 'images/5.svg', description: 'Commits, branches et travail collaboratif.' },
  { id: 6, title: 'Conférence cybersécurité', category: 'Conférence', date: '2027-03-18', place: 'Amphi B', price: 8, imageUrl: 'images/6.svg', description: 'Protéger ses comptes et ses données au quotidien.' },
];

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  private readonly favoriteService = inject(FavoriteService);

  categories = ['Tous', 'Atelier', 'Conférence', 'Rencontre', 'Compétition', 'Sport'];
  events = signal(EVENTS);
  selectedCategory = signal('Tous');
  favorites = this.favoriteService.favorites;
  favoritesCount = computed(() => this.favorites().length);

  filteredEvents = computed(() =>
    this.selectedCategory() === 'Tous'
      ? this.events()
      : this.events().filter((e) => e.category === this.selectedCategory()),
  );

  selectCategory(category: string) {
    this.selectedCategory.set(category);
  }

  toggleFavorite(id: number) {
    this.favorites.update((list) =>
      list.includes(id) ? list.filter((f) => f !== id) : [...list, id],
    );
  }
}
