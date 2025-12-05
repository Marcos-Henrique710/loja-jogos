import { Component } from '@angular/core';
import { GameListComponent } from './components/game-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GameListComponent],
  template: '<app-game-list></app-game-list>',
  styles: []
})
export class AppComponent {
  readonly title = 'loja-jogos';
}
