import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: true,
  template: `
    <div>
      <p data-testid="count">{{ count() }}</p>
      <button type="button" (click)="increment()">Increment</button>
      <button type="button" (click)="decrement()">Decrement</button>
      <button type="button" (click)="reset()">Reset</button>
    </div>
  `,
})
export class CounterComponent {
  readonly count = signal(0);

  increment(): void {
    this.count.update((value) => value + 1);
  }

  decrement(): void {
    this.count.update((value) => value - 1);
  }

  reset(): void {
    this.count.set(0);
  }
}
