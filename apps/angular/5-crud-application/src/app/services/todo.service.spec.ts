import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Todo } from '../models/todo.model';
import { TodoService } from './todo.service';

describe('TodoService', () => {
  let service: TodoService;
  let httpMock: HttpTestingController;
  const apiUrl = 'https://jsonplaceholder.typicode.com/todos';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), TodoService],
    });
    service = TestBed.inject(TodoService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getTodos', () => {
    it('should fetch todos from the API', (done) => {
      const mockTodos: Todo[] = [
        { id: 1, title: 'Test Todo 1', completed: false, userId: 1 },
        { id: 2, title: 'Test Todo 2', completed: true, userId: 1 },
      ];

      service.getTodos().subscribe((todos) => {
        expect(todos).toEqual(mockTodos);
        expect(todos.length).toBe(2);
        done();
      });

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.method).toBe('GET');
      req.flush(mockTodos);
    });

    it('should handle empty todo list', (done) => {
      service.getTodos().subscribe((todos) => {
        expect(todos).toEqual([]);
        expect(todos.length).toBe(0);
        done();
      });

      const req = httpMock.expectOne(apiUrl);
      req.flush([]);
    });

    it('should handle HTTP error', (done) => {
      const errorMessage = 'Server error';

      service.getTodos().subscribe({
        next: () => fail('should have failed with 500 error'),
        error: (error) => {
          expect(error.status).toBe(500);
          done();
        },
      });

      const req = httpMock.expectOne(apiUrl);
      req.flush(errorMessage, { status: 500, statusText: 'Server Error' });
    });
  });

  describe('updateTodo', () => {
    it('should update a todo via PUT request', (done) => {
      const mockTodo: Todo = {
        id: 1,
        title: 'Updated Todo',
        completed: true,
        userId: 1,
      };

      service.updateTodo(mockTodo).subscribe((todo) => {
        expect(todo).toEqual(mockTodo);
        done();
      });

      const req = httpMock.expectOne(`${apiUrl}/${mockTodo.id}`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(mockTodo);
      req.flush(mockTodo);
    });

    it('should handle update error', (done) => {
      const mockTodo: Todo = {
        id: 1,
        title: 'Updated Todo',
        completed: true,
        userId: 1,
      };

      service.updateTodo(mockTodo).subscribe({
        next: () => fail('should have failed with 404 error'),
        error: (error) => {
          expect(error.status).toBe(404);
          done();
        },
      });

      const req = httpMock.expectOne(`${apiUrl}/${mockTodo.id}`);
      req.flush('Not Found', { status: 404, statusText: 'Not Found' });
    });
  });

  describe('deleteTodo', () => {
    it('should delete a todo via DELETE request', (done) => {
      const todoId = 1;

      service.deleteTodo(todoId).subscribe((response) => {
        expect(response).toBeNull();
        done();
      });

      const req = httpMock.expectOne(`${apiUrl}/${todoId}`);
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });

    it('should handle delete error', (done) => {
      const todoId = 1;

      service.deleteTodo(todoId).subscribe({
        next: () => fail('should have failed with 404 error'),
        error: (error) => {
          expect(error.status).toBe(404);
          done();
        },
      });

      const req = httpMock.expectOne(`${apiUrl}/${todoId}`);
      req.flush('Not Found', { status: 404, statusText: 'Not Found' });
    });
  });
});
