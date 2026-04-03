import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { TodoService } from './todo.service';
import { TodoStore } from './todo.store';

describe('TodoStore', () => {
  let todoServiceSpy: jest.Mocked<TodoService>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        TodoStore,
        {
          provide: TodoService,
          useValue: {
            getTodos: jest.fn(),
            updateTodo: jest.fn(),
            deleteTodo: jest.fn(),
          },
        },
      ],
    });

    todoServiceSpy = TestBed.inject(TodoService) as jest.Mocked<TodoService>;
  });
  it('should create the store', () => {
    const store = TestBed.inject(TodoStore);
    expect(store).toBeTruthy();
  });

  it('should have initial state', () => {
    todoServiceSpy.getTodos.mockReturnValue(
      of([{ id: 1, title: 'Test Todo', completed: false, userId: 1 }]),
    );
    const loadTodosSpy = jest.spyOn(todoServiceSpy, 'getTodos');

    const store = TestBed.inject(TodoStore);
    expect(loadTodosSpy).toHaveBeenCalled();
    expect(store.error()).toBeNull();
    expect(store.entities()).toEqual([
      { id: 1, title: 'Test Todo', completed: false, userId: 1 },
    ]);
    expect(store.loading()).toBe(false);
    expect(store.hasError()).toBe(false);
  });

  it('should update a todo', () => {
    const initialTodo = {
      id: 1,
      title: 'Test Todo',
      completed: false,
      userId: 1,
    };
    const updatedTodo = { ...initialTodo, completed: true };
    todoServiceSpy.getTodos.mockReturnValue(of([initialTodo]));
    todoServiceSpy.updateTodo.mockReturnValue(of(updatedTodo));

    const store = TestBed.inject(TodoStore);
    store.updateTodo(updatedTodo);

    expect(store.entities()).toEqual([updatedTodo]);
    expect(store.error()).toBeNull();
    expect(store.loading()).toBe(false);
    expect(store.hasError()).toBe(false);
  });

  it('should delete a todo', () => {
    const todo1 = { id: 1, title: 'Test Todo 1', completed: false, userId: 1 };
    const todo2 = { id: 2, title: 'Test Todo 2', completed: false, userId: 1 };
    todoServiceSpy.getTodos.mockReturnValue(of([todo1, todo2]));
    todoServiceSpy.deleteTodo.mockReturnValue(of(void 0));

    const store = TestBed.inject(TodoStore);
    store.deleteTodo(1);

    expect(store.entities()).toEqual([todo2]);
    expect(store.error()).toBeNull();
    expect(store.loading()).toBe(false);
    expect(store.hasError()).toBe(false);
  });
});
