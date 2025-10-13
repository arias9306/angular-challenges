import { Component, inject } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { randText } from '@ngneat/falso';
import { Todo } from './models/todo.model';
import { TodoStore } from './services/todo.store';

@Component({
  imports: [MatProgressSpinnerModule],
  selector: 'app-root',
  template: `
    @let todos = this.todos();
    <h1>Todo List - #{{ todos.length }}</h1>
    @if (loading()) {
      <mat-spinner></mat-spinner>
    } @else {
      <ul class="todo-list">
        @for (todo of todos; track todo.id) {
          <li>
            <span class="todo-title">{{ todo.title }}</span>
            <div class="todo-actions">
              <button (click)="update(todo)">Update</button>
              <button (click)="delete(todo.id)">Delete</button>
            </div>
          </li>
        }
      </ul>
    }
    @if (hasError()) {
      <p style="color: red;">Error: {{ error() }}</p>
    }
  `,
  styleUrls: ['./app.component.css'],
  providers: [TodoStore],
})
export class AppComponent {
  private readonly todoStore = inject(TodoStore);
  protected readonly todos = this.todoStore.entities;
  protected readonly hasError = this.todoStore.hasError;
  protected readonly error = this.todoStore.error;
  protected readonly loading = this.todoStore.loading;

  update(todo: Todo) {
    todo.title = randText();
    this.todoStore.updateTodo(todo);
  }

  delete(id: number) {
    this.todoStore.deleteTodo(id);
  }
}
