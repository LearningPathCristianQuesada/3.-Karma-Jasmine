import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CounterComponent } from './counter.component';

describe('CounterComponent', () => {
  let component: CounterComponent;
  let fixture: ComponentFixture<CounterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CounterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CounterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should start at zero', () => {
    expect(component.count()).toBe(0);
  });

  it('should increment the count', () => {
    component.increment();

    expect(component.count()).toBe(1);
  });

  it('should decrement the count', () => {
    component.increment();
    component.decrement();

    expect(component.count()).toBe(0);
  });

  it('should allow the count to go below zero and reset it', () => {
    component.decrement();
    expect(component.count()).toBe(-1);

    component.reset();
    expect(component.count()).toBe(0);
  });
});
