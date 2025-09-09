import { Inject, Injectable, OnDestroy } from '@angular/core';
import { Observable, BehaviorSubject, of, Subscription, interval, throwError } from 'rxjs';
import { map, catchError, finalize } from 'rxjs/operators';
import { AccountUser, CheckUser, ICambioClaveDTO, Ies, ILoginDTO, ILoginRequestDTO, ITipoDocumentoDTO, IUsuarioXIESDTO, Profile, User } from '../../../models/auth/auth.model';
import { AuthHTTPService } from './auth-http';
import { Router } from '@angular/router';
import { MenuAux, SubMenuAux } from '../../../models/auth/menu.model';
import { ConvertUserPipe } from 'src/app/pipes/convert-user.pipe';
import {
  browserLocalStorageKey,
  menuLocalStorageKey,
  MINUTES_IN_MILISECONDS,
  profileLocalStorageKey,
  publicIpLocalStorageKey,
  ROUTES,
  selectedProfileLocalStorageKey,
  sessionExpirationProfileLocalStorageKey,
  tokenLocalStorageKey,
  userLocalStorageKey
} from 'src/app/common/const';
import { ConvertProfilePipe } from 'src/app/pipes/convert-profile.pipe';
import { DOCUMENT } from '@angular/common';
import { IpAddressService } from './ip-address.service';
import { SharedService } from './shared.service';
import { ToastrService } from 'ngx-toastr';

export type UserType = ILoginDTO | undefined;
export type UserXIesType = IUsuarioXIESDTO | string;

@Injectable({
  providedIn: 'root',
})
export class AuthService implements OnDestroy {
  // private fields
  private unsubscribe: Subscription[] = []; // Read more: => https://brianflove.com/2016/12/11/anguar-2-unsubscribe-observables/
  private logoutTimer: ReturnType<typeof setTimeout>;
  private timerSubject: Subscription | null = null;
  ip: string = '';
  browser: string = '';

  // public fields
  currentUser$: Observable<UserType>;
  isLoading$: Observable<boolean>;
  currentUserSubject: BehaviorSubject<UserType>;
  isLoadingSubject: BehaviorSubject<boolean>;
  sessionDuration = MINUTES_IN_MILISECONDS;

  menuDataSubject =
    new BehaviorSubject<MenuAux[] | null>(this.getVariableFromLocalStorage<MenuAux[] | null>(menuLocalStorageKey));
  menuData$ = this.menuDataSubject.asObservable();
  selectedProfileSubject =
    new BehaviorSubject<string | null>(this.getVariableFromLocalStorage<string | null>(selectedProfileLocalStorageKey));
  selectedProfile$ = this.selectedProfileSubject.asObservable();
  timeLeft$ = new BehaviorSubject<number>(0);

  constructor(
    private authHttpService: AuthHTTPService,
    private router: Router,
    private convertUserPipe: ConvertUserPipe,
    private convertProfilePipe: ConvertProfilePipe,
    private ipAddressService: IpAddressService,
    private sharedService: SharedService,
    private toastr: ToastrService,
    @Inject(DOCUMENT) private dom: Document,
  ) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(false);
    this.currentUserSubject = new BehaviorSubject<UserType>(undefined);
    this.currentUser$ = this.currentUserSubject.asObservable();
    this.isLoading$ = this.isLoadingSubject.asObservable();
    const subscr = this.getUserByToken().subscribe();
    this.unsubscribe.push(subscr);
  }

  // public methods
  login(userCredentials: ILoginRequestDTO): Observable<UserType> {
    this.isLoadingSubject.next(true);
    return this.authHttpService.login(userCredentials).pipe(
      map((auth: ILoginDTO) => {
        if (auth) {
          const user = this.convertUserPipe.transform(auth);
          const profiles = this.convertProfilePipe.transform(auth.perfiles);
          if (profiles.length === 0) {
            this.logout();
          }
          this.setVariableToLocalStorage(tokenLocalStorageKey, auth.usuarioDTO.token)
          this.setVariableToLocalStorage(userLocalStorageKey, user);
          this.generateMenu(profiles[0]);
          this.setSelectedProfile(profiles[0].name);
          this.setVariableToLocalStorage(profileLocalStorageKey, profiles);
          this.initTimeout(auth.usuarioDTO.session);
        } else {
          this.logout();
        }
        return auth;
      }),
      catchError((err) => {
        this.sharedService.checkError(err);
        return of(undefined);
      }),
      finalize(() => this.isLoadingSubject.next(false))
    );
  }

  async getPublicIP() {
    this.ip = await this.ipAddressService.getIp();
    this.setVariableToLocalStorage(publicIpLocalStorageKey, this.ip);
  }

  getBrowserInfo() {
    const userAgent = navigator.userAgent;
    this.browser = 'Desconocido';
    if (userAgent.includes('Firefox')) {
      this.browser = 'Mozilla Firefox';
    } else if (userAgent.includes('Edg')) {
      this.browser = 'Microsoft Edge';
    } else if (userAgent.includes('Chrome')) {
      this.browser = 'Google Chrome';
    } else if (userAgent.includes('Safari')) {
      this.browser = 'Apple Safari';
    } else if (userAgent.includes('Opera') || userAgent.includes('OPR')) {
      this.browser = 'Opera';
    }
    this.setVariableToLocalStorage(browserLocalStorageKey, this.browser);
  }

  initTimeout(minutes: number) {
    this.clearTimeout();
    const now = Date.now();
    const duration = this.sessionDuration * minutes
    const expirationTime = now + duration;
    this.setVariableToLocalStorage(sessionExpirationProfileLocalStorageKey, expirationTime.toString())
    this.updateTimeLeft();
    this.initTimer();
    this.setLogoutTimer(duration);
  }

  setLogoutTimer(timeRemaining: number) {
    this.logoutTimer = setTimeout(() => {
      this.logout();
    }, timeRemaining);
  }

  checkSessionOnReload() {
    const expirationTime = this.getVariableFromLocalStorage<string>(sessionExpirationProfileLocalStorageKey);
    if (expirationTime) {
      const now = Date.now();
      const timeRemaining = parseInt(expirationTime) - now;
      if (timeRemaining > 0) {
        this.setLogoutTimer(timeRemaining);
        this.updateTimeLeft();
        this.initTimer();
      } else {
        this.logout();
      }
    }
  }

  private initTimer() {
    this.timerSubject = interval(1000).subscribe(() => this.updateTimeLeft());
  }

  private updateTimeLeft() {
    const expirationTime = this.getVariableFromLocalStorage<string>(sessionExpirationProfileLocalStorageKey);
    if (expirationTime) {
      const now = Date.now();
      const timeRemaining = parseInt(expirationTime) - now;
      if (timeRemaining > 0) {
        this.timeLeft$.next(Math.floor(timeRemaining / 1000)); // Emitir tiempo en segundos
      } else {
        this.logout();
      }
    }
  }

  clearTimeout() {
    if (this.logoutTimer) {
      clearTimeout(this.logoutTimer);
    }
    this.timerSubject?.unsubscribe();
  }

  generateMenu(profile: Profile) {
    let countAux: number =0;
    let menuAux: MenuAux = {
      component: '',
      submenus: [],
      title: ''
    };
    const menu: MenuAux[] = [];
    let subMenuAux: SubMenuAux;
    for (let i = 0; i < profile.options.length; i++) {
      const profileMenu =  profile.options[i]
      if(profileMenu.parentId === null) {
        if(menuAux !== null && menuAux.title !== '') {
          menu.push(menuAux);
        }
        menuAux = new MenuAux(profileMenu.name, profileMenu.url);
        menuAux.submenus = [];
      }
      else {
        subMenuAux = new SubMenuAux(profileMenu.name, profileMenu.url);
        menuAux.submenus.push(subMenuAux);
      }
      countAux ++;
      if(countAux === profile.options.length) {
        menu.push(menuAux);
      }
    }
    this.setVariableToLocalStorage(menuLocalStorageKey, menu)
    this.menuDataSubject.next(menu);
    this.selectedProfileSubject.next(profile.name);
  }

  logout() {
    this.clearTimeout();
    localStorage.removeItem(tokenLocalStorageKey);
    localStorage.removeItem(userLocalStorageKey);
    localStorage.removeItem(menuLocalStorageKey);
    localStorage.removeItem(profileLocalStorageKey);
    localStorage.removeItem(selectedProfileLocalStorageKey);
    localStorage.removeItem(sessionExpirationProfileLocalStorageKey);
    localStorage.removeItem(publicIpLocalStorageKey);
    localStorage.removeItem(browserLocalStorageKey);
    this.router.navigate([ROUTES.auth.login.path], {
      queryParams: {},
    });
  }

  getUserByToken(): Observable<string | undefined> {
    const auth = this.getVariableFromLocalStorage<string>(tokenLocalStorageKey);
    if (!auth) {
      return of(undefined);
    }
    return of(auth);
  }

  forgotPassword(usuario: IUsuarioXIESDTO): Observable<IUsuarioXIESDTO> {
    this.isLoadingSubject.next(true);
    return this.authHttpService
      .getEmailFromIdentification(usuario)
      .pipe(
        finalize(() => this.isLoadingSubject.next(false))
      );
  }

  sendEmail(usuario: ICambioClaveDTO): Observable<ICambioClaveDTO> {
    this.isLoadingSubject.next(true);
    return this.authHttpService
      .sendEmail(usuario)
      .pipe(
        finalize(() => this.isLoadingSubject.next(false))
      );
  }

  changePassword(usuario: ICambioClaveDTO): Observable<ICambioClaveDTO> {
    this.isLoadingSubject.next(true);
    return this.authHttpService
      .changePassword(usuario)
      .pipe(
        finalize(() => this.isLoadingSubject.next(false))
      );
  }

  getDocumentTypes() {
    this.isLoadingSubject.next(true);
    return this.authHttpService.getDocumentTypes('I').pipe(
      map((documentTypes: ITipoDocumentoDTO[]) => {
        return documentTypes;
      }),
      finalize(() => this.isLoadingSubject.next(false))
    );
  }

  getInformationOfUser(user: CheckUser) {
    this.isLoadingSubject.next(true);
    return this.authHttpService.checkUser(user).pipe(
      map((userInformation: AccountUser) => {
        return userInformation;
      }),
      catchError((err) => {
        this.sharedService.checkError(err);
        return of(undefined);
      }),
      finalize(() => this.isLoadingSubject.next(false))
    );
  }

  createPin(user: IUsuarioXIESDTO) {
    this.isLoadingSubject.next(true);
    return this.authHttpService.createPin(user).pipe(
      map((userInformation: IUsuarioXIESDTO) => {
        return userInformation;
      }),
      catchError((err) => {
        this.sharedService.checkError(err);
        if(err.error?.codigoError === '312') {
          return of(err.error.codigoError);  
        }
        return of(undefined);
      }),
      finalize(() => this.isLoadingSubject.next(false))
    );
  }

  createAccount(user: IUsuarioXIESDTO) {
    this.isLoadingSubject.next(true);
    return this.authHttpService.createAccount(user).pipe(
      map((userInformation: IUsuarioXIESDTO) => {
        this.toastr.success('Usuario creado con exito', 'Exito!')
        return userInformation;
      }),
      catchError((err) => {
        this.sharedService.checkError(err);
        this.isLoadingSubject.next(false)
        if(err?.error?.codigoError === '307') {
          return of(err.error.codigoError);  
        }
        return of(undefined);
      })
    );
  }

  setSelectedProfile(profile: string) {
    this.setVariableToLocalStorage(selectedProfileLocalStorageKey, profile)
  }

  getVariableFromLocalStorage<T>(key: string): T | null {
    const item = localStorage.getItem(key);
    if (!item) return null;
    try {
      const parsed = JSON.parse(item);
      return parsed as T;
    } catch {
      return item as unknown as T;
    }
  }

  getUser(): User | null {
    return this.getVariableFromLocalStorage<User>(userLocalStorageKey);
  }

  getUserId (): number | undefined {
    const user = this.getVariableFromLocalStorage<User>(userLocalStorageKey);
    return user?.id;
  }

  getPeriodId (): string | undefined {
    const user = this.getVariableFromLocalStorage<User>(userLocalStorageKey);
    return user?.period;
  }

  getUserAuth(username: string, password: string): ILoginRequestDTO {
    const ip = this.getVariableFromLocalStorage<string>(publicIpLocalStorageKey) || '';
    const browser = this.getVariableFromLocalStorage<string>(browserLocalStorageKey) || '';
    return {
      identificacion: username?.trim(),
      password: password,
      ip: ip,
      navegador: browser
    }
  }

  // private methods

  private setVariableToLocalStorage<T>(key: string, value: T) {
    localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
  }

  ngOnDestroy() {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}
