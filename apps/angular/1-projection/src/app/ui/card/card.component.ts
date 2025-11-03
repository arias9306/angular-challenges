import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  contentChild,
  input,
  output,
  TemplateRef,
} from '@angular/core';
import { CardItemTemplateDirective } from './card-item.directive';

@Component({
  selector: 'app-card',
  host: {
    class: 'flex w-fit flex-col gap-3 rounded-md border-2 border-black p-4',
  },
  template: `
    <ng-content select="img" />

    <section>
      @for (item of list(); track item) {
        <ng-container
          [ngTemplateOutlet]="listItemTemplate()"
          [ngTemplateOutletContext]="{ $implicit: item }" />
      }
    </section>

    <button
      class="rounded-sm border border-blue-500 bg-blue-300 p-2"
      (click)="add.emit()">
      Add
    </button>
  `,
  imports: [NgTemplateOutlet],
})
export class CardComponent {
  readonly list = input<any[] | null>(null);
  readonly listItemTemplate = contentChild.required(CardItemTemplateDirective, {
    read: TemplateRef,
  });
  readonly add = output<void>();
}
