import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SearchService } from './search.service';
import { Subject, Subscription, catchError, debounceTime, distinctUntilChanged, switchMap, of } from 'rxjs';

@Component({
  selector: 'app-search-autocomplete',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-autocomplete.component.html',
  styleUrls: ['./search-autocomplete.component.scss']
})
export class SearchAutocompleteComponent implements OnInit, OnDestroy {
  searchTerm = '';
  suggestions = signal<string[]>([]);
  private searchSubject = new Subject<string>();
  private subscription!: Subscription;

  constructor(private searchService: SearchService) {}

  ngOnInit() {
    this.subscription = this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(term =>
        this.searchService.getSuggestions(term).pipe(
          catchError(() => of([]))
        )
      )
    ).subscribe(results => {
      this.suggestions.set(results);
    });
  }

  onSearchChange(term: string) {
    this.searchSubject.next(term);
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
