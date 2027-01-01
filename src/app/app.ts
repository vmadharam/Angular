import { Component, computed, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { SlicePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AddressListComponent } from './features/address-list/address-list.component';
import { PhotoListComponent } from './features/photo-list/photo-list.component';
import { ShoppingListComponent } from './features/shopping-list/shopping-list.component';
import { TemperatureConverterComponent } from './features/temperature-converter/temperature-converter.component';
import { Address } from './models/address';
import { Comment, Todo } from './models/json-placeholder';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    SlicePipe,
    UpperCasePipe,
    FormsModule,
    PhotoListComponent,
    ShoppingListComponent,
    AddressListComponent,
    TemperatureConverterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  addresses: Address[] = [
    { street: 'Third Avenue', city: 'New York', zipCode: '10001' },
    { street: 'Constitution Avenue', city: 'Washington', zipCode: '20001' }
  ];
  shoppingItems = ['Bread', 'Eggs', 'Milk'];
  firstName = 'Venu';
  lastName = signal('Madharam');

  public todos = signal<Todo[]>([]);
  public comments = signal<Comment[]>([]);
  public todosError = signal<string | null>(null);
  public commentsError = signal<string | null>(null);
  private todosApiUrl = 'https://jsonplaceholder.typicode.com/todos';
  private commentsApiUrl = 'https://jsonplaceholder.typicode.com/comments';
  constructor(private http: HttpClient) {}

  protected readonly title = signal('Angular');

  ngOnInit(): void {
    this.http.get<Todo[]>(this.todosApiUrl).subscribe({
      next: (data) => this.todos.set(data),
      error: () =>
        this.todosError.set('Could not load todos. Check your connection and try again.')
    });
    this.http.get<Comment[]>(this.commentsApiUrl).subscribe({
      next: (data) => this.comments.set(data),
      error: () =>
        this.commentsError.set('Could not load comments. Check your connection and try again.')
    });
  }

  public myClickHandler() {
    alert('Button Clicked');
  }

  count = signal(0);

  isEven = computed(() => this.count() % 2 === 0);

  increment() {
    this.count.set(this.count() + 1);
  }

  decrement() {
    this.count.set(this.count() - 1);
  }

  updateLastName(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.lastName.set(event.target.value);
    }
  }
}