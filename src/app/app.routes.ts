import { Routes } from '@angular/router';
import { UsersComponent } from './users/users';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'users', component: UsersComponent },
];
