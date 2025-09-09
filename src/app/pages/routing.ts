import { Routes } from '@angular/router';
import { AuthGuard } from '../modules/auth/services/auth.guard';

const Routing: Routes = [
  {
    path: 'register',
    canActivate: [],
    loadChildren: () =>
      import('../modules/registration-form/registration-form.module').then((m) => m.RegistrationFormModule),
  },
  {
    path: 'zone',
    canActivate: [],
    loadChildren: () =>
      import('../modules/verification/verification.module').then((m) => m.VerificationModule),
  },
  {
    path: 'inscription',
    redirectTo: '/register',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'error/404',
  },
];

export { Routing };
