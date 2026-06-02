import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, PessoaListaComponent],
  templateUrl: './app.html', // Garanta que está assim, sem o '.component'
  styleUrl: './app.css'       // Garanta que está assim, sem o '.component'
})
export class App {
  protected readonly title = signal('crud-pessoas-front');
}
