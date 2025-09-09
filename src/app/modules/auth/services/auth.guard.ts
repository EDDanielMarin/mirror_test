import { Injectable } from '@angular/core';
import { Router, RouterStateSnapshot } from '@angular/router';
import { AuthService } from './auth.service';
import { MENU_VALUES, ROUTES, selectedProfileLocalStorageKey, STUDENT, tokenLocalStorageKey, ZONE } from 'src/app/common/const';

@Injectable({ providedIn: 'root' })
export class AuthGuard  {
  constructor(private authService: AuthService,) {}

  canActivate(router: Router, state: RouterStateSnapshot) {
    const currentUser = this.authService.getVariableFromLocalStorage(tokenLocalStorageKey);
    if (currentUser) {
      const selectedProfile = this.authService.getVariableFromLocalStorage<string>(selectedProfileLocalStorageKey);
      let value = false;
      const url = state.url;
      if(!value && selectedProfile === MENU_VALUES[STUDENT]) {
        Object.keys(ROUTES.register).forEach(x => {
          if(ROUTES.register[x].path === url) {
            value = true
          }
        })
      }
      if(!value && selectedProfile === MENU_VALUES[ZONE]) {
        Object.keys(ROUTES.zone).forEach(x => {
          if(ROUTES.zone[x].path === url) {
            value = true
          }
        })
      }
      if(!value) {
        router.navigate(['error/404'])
      }
      return value;
    }

    // not logged in so redirect to login page with the return url
    this.authService.logout();
    return false;
  }

  validateOption(state: RouterStateSnapshot, options: { [key: string]: string }) {
    const urlSegments = state.url.split('/');
    let value = false
    Object.keys(options).forEach((option: string) => {
      if(options[option] === urlSegments[urlSegments.length]) {
        value = true
      }
    })
    return value;
  }
}
