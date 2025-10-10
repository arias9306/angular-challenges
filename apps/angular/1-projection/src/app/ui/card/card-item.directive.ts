import { Directive, input } from '@angular/core';

interface CardItemTemplateContext<T> {
  $implicit: T;
}

@Directive({
  selector: '[cardItemTemplate]',
})
export class CardItemTemplateDirective<T> {
  cardItemTemplate = input.required<T[]>();
  static ngTemplateContextGuard<T>(
    directive: CardItemTemplateDirective<T>,
    ctx: unknown,
  ): ctx is CardItemTemplateContext<T> {
    return true;
  }
}
