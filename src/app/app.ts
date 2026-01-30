import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
 public title: string = 'Mi primera aplicación en Angular';
 public counter :number =10;

 variation(value: number): void {
    this.counter += value;
  }
  reset (): void {
    this.counter = 10;
  }
}
