import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { TodoStore } from './todo.store';

describe('TodoStore', () => {
  it('should create the store', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), TodoStore],
    });
    const store = TestBed.inject(TodoStore);
    expect(store).toBeTruthy();
  });

  it('should create the store', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), TodoStore],
    });
    const store = TestBed.inject(TodoStore);
    expect(store).toBeTruthy();
  });
});
