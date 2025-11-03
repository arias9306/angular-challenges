import { Component } from '@angular/core';
import { HeavyComputationPipe } from './heavyComputation.pipe';

@Component({
  selector: 'app-root',
  imports: [HeavyComputationPipe],
  template: `
    <ul style="list-style: none;">
      @for (person of persons; track person) {
        <li>{{ person | heavyComputation: $index }}</li>
      }
    </ul>
  `,
})
export class AppComponent {
  persons = ['toto', 'jack', 'marie', 'lucie', 'sophie', 'jean'];
}
