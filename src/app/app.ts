// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.scss'
// })
// export class App {
//   protected readonly title = signal('search-autocomplete-app');
// }

// import { Component } from '@angular/core';
// import { SearchAutocompleteComponent } from './search-autocomplete.component';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [SearchAutocompleteComponent],
//   templateUrl: './app.html',
// })
// export class AppComponent {}


import { Component } from '@angular/core';
import { SearchAutocompleteComponent } from './serach-autocomplete/search-autocomplete.component';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SearchAutocompleteComponent, HttpClientModule],
  templateUrl: './app.html',
})
export class AppComponent {}

