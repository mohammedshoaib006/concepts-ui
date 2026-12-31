import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Signals } from './signals/signals';

@Component({
  imports: [RouterOutlet, Signals],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('concepts-ui');
}
