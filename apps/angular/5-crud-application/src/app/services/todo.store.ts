import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { tapResponse } from '@ngrx/operators';
import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import {
  removeEntity,
  setAllEntities,
  updateEntity,
  withEntities,
} from '@ngrx/signals/entities';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap } from 'rxjs';
import { Todo } from '../models/todo.model';
import { TodoService } from './todo.service';

type TodoStore = {
  error: string | null;
  loading: boolean;
};

const initialState: TodoStore = {
  error: null,
  loading: false,
};

export const TodoStore = signalStore(
  withState(initialState),
  withEntities<Todo>(),
  withComputed(({ error }) => ({
    hasError: () => error() !== null,
  })),
  withMethods((store, todoService = inject(TodoService)) => ({
    loadTodos: rxMethod<void>(
      pipe(
        switchMap(() => todoService.getTodos()),
        tapResponse({
          next: (todos: Todo[]) => {
            patchState(store, setAllEntities(todos));
            patchState(store, { error: null, loading: false });
          },
          error: (error: unknown) => {
            patchState(store, { error: (error as HttpErrorResponse).message });
          },
        }),
      ),
    ),
    updateTodo: rxMethod<Todo>(
      pipe(
        switchMap((todo) => todoService.updateTodo(todo)),
        tapResponse({
          next: (updatedTodo: Todo) => {
            patchState(
              store,
              updateEntity({ id: updatedTodo.id, changes: updatedTodo }),
            );
          },
          error: console.error,
        }),
      ),
    ),
    deleteTodo: rxMethod<number>(
      pipe(
        switchMap((id) =>
          todoService.deleteTodo(id).pipe(switchMap(() => [id])),
        ),
        tapResponse({
          next: (deletedId: number) => {
            patchState(store, removeEntity(deletedId));
          },
          error: console.error,
        }),
      ),
    ),
    _setLoading: (loading: boolean) => patchState(store, { loading }),
  })),
  withHooks({
    onInit(store) {
      store._setLoading(true);
      store.loadTodos();
    },
  }),
);
