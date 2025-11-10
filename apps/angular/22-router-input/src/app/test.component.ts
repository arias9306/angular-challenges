import { Component, input } from '@angular/core';

@Component({
  selector: 'app-subscription',
  template: `
    <div>TestId: {{ testId() }}</div>
    <div>Permission: {{ permission() }}</div>
    <div>User: {{ user() }}</div>
    <div>Test: {{ test() }}</div>
    <div>Resolver Promise: {{ requested() }}</div>
  `,
})
export default class TestComponent {
  public testId = input<string>();
  public permission = input<string>();
  public user = input<string>();
  public test = input<string>();
  public requested = input<string>();
}
