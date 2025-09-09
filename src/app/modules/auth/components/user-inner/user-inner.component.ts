import { ChangeDetectorRef, Component, HostBinding, OnDestroy, OnInit } from '@angular/core';
import { Observable, Subscription, take } from 'rxjs';
import { Profile, User } from 'src/app/models/auth/auth.model';
import { CONSTANTS, MENU_VALUES, profileLocalStorageKey, userLocalStorageKey } from 'src/app/common/const';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-user-inner',
  templateUrl: './user-inner.component.html',
})
export class UserInnerComponent implements OnInit, OnDestroy {
  @HostBinding('class')
  class = `menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-600 menu-state-bg menu-state-primary fw-bold py-4 fs-6 w-275px`;
  @HostBinding('attr.data-kt-menu') dataKtMenu = 'true';

  user: User | null;
  profiles: Profile[] | null
  selectedProfile$: Observable<string | null>
  private unsubscribe: Subscription[] = [];
  selectedProfile: string | null;

  protected readonly labels = CONSTANTS.home;
  protected readonly MENU_VALUES = MENU_VALUES

  constructor(
    private auth: AuthService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.user = this.auth.getVariableFromLocalStorage<User>(userLocalStorageKey);
    this.profiles = this.auth.getVariableFromLocalStorage<Profile[]>(profileLocalStorageKey);
    this.selectedProfile$ = this.auth.selectedProfileSubject.asObservable()
    this.selectedProfile$.pipe(take(1)).subscribe(value => {
      this.selectedProfile = value;
      this.cdr.detectChanges();
    });
  }

  logout() {
    this.auth.logout();
    document.location.reload();
  }

  setMenu(profile: Profile) {
    this.auth.setSelectedProfile(profile.name);
    this.auth.generateMenu(profile)
  }

  ngOnDestroy() {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}

