import { Component, signal } from '@angular/core';
import { CounterComponent } from './counter.component';

@Component({
  selector: 'app-root',
  imports: [CounterComponent],
  template: `
    <h1>Welcome to {{ title() }}!</h1>
    <app-counter></app-counter>
  `,
  styles: [],
})
export class App {
  protected readonly title = signal('angular-counter-app');
}
