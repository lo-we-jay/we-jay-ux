import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.Home),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login),

  },
  {
    path: 'dj',
    loadComponent: () => loadRemoteModule('we-jay-dj', './Component').then((m) => m.AppComponent),
  },
  {
    path: 'guest',
    loadComponent: () => loadRemoteModule('we-jay-guest', './Component').then((m) => m.AppComponent),
  },
  // fallback
  // { path: '**', redirectTo: '' }
];