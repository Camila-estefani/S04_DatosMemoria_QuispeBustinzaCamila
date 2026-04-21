import { Component, signal } from '@angular/core';
import { Viajes } from './viajes/viajes';

@Component({
  selector: 'app-root',
  imports: [Viajes],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('S04_DatosMemoria_QuispeBustinzaCamila');
}
