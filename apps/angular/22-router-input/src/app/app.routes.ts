import { ResolveFn, Route } from '@angular/router';

export const promiseResolver: ResolveFn<string> = () => {
  return new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve('This is a promise resolved user value');
    }, 4000);
  });
};

export const appRoutes: Route[] = [
  {
    path: '',
    loadComponent: () => import('./home.component'),
  },
  {
    path: 'subscription/:testId',
    loadComponent: () => import('./test.component'),
    data: {
      permission: 'admin',
    },
    resolve: {
      test: () => 'resolvedTestValue',
      requested: promiseResolver,
    },
  },
];
