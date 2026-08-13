import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  constructor(private http: HttpClient) {}

  // Replace with your real API endpoint if available
  getSuggestions(term: string): Observable<string[]> {
    if (!term.trim()) {
      return of([]); // return empty if no search term
    }

    // Example using FakeStore API (products)
    return this.http.get<any[]>('https://api.escuelajs.co/api/v1/products').pipe(
      map(products =>
        products
          .map(p => p.title)
          .filter(title => title.toLowerCase().includes(term.toLowerCase()))
          .slice(0, 5) // limit to 5 suggestions
      )
    );
  }
}
