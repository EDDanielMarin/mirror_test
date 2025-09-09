import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { first } from 'rxjs/operators';
import { AuthService } from '../../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ILoginDTO, ILoginRequestDTO } from '../../../../models/auth/auth.model';
import { browserLocalStorageKey, CONSTANTS, MENU_VALUES, publicIpLocalStorageKey, REGEX_IDENTIFICATION, REGEX_PASSWORD, ROUTES, ZONE } from 'src/app/common/const';
import { NgxSpinnerService } from 'ngx-spinner';
import { ReCaptchaV3Service } from 'ngx-captcha';
import { environment } from 'src/environments/environment';
import {ProgramService} from "../../services/pogram.service";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit, OnDestroy {
  loginForm: FormGroup;
  hasError: boolean;
  returnUrl: string;
  isLoading: boolean;
  loadingTokenRecaptcha = false;
  showPassword: boolean = false;

  protected readonly labels = CONSTANTS.auth;
  protected readonly routes = ROUTES;
  protected readonly regexIdentification = REGEX_IDENTIFICATION;
  protected readonly regexPassword = REGEX_PASSWORD;

  // private fields
  private unsubscribe: Subscription[] = [];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router,
    private spinner: NgxSpinnerService,
    private cdr: ChangeDetectorRef,
    private reCaptchaV3Service: ReCaptchaV3Service,
    private programService: ProgramService,
  ) {
    this.initForm();
    this.reCaptchaV3Service.execute(environment.recaptcha.siteKey, 'login', (token) => {
      this.loginForm.get('recaptcha')?.setValue(token);
    }, {
        useGlobalDomain: false
    });
  }

  get programName(): string {
    return this.programService.getCurrentProgram()?.name || '';
  }

  ngOnInit(): void {
    this.authService.selectedProfile$.subscribe(selectedProfile => {
      const defaultRoute = selectedProfile === MENU_VALUES[ZONE] ? ROUTES.zone.printForm.path : ROUTES.register.form.path
      this.returnUrl = this.route.snapshot.queryParams['returnUrl'.toString()] || defaultRoute;
      this.cdr.detectChanges();
    });
    this.authService.isLoading$.subscribe(isLoading => {
      this.isLoading = isLoading;
      if (isLoading) {
        this.spinner.show();
      } else {
        this.spinner.hide();
      }
      this.cdr.detectChanges();
    });
  }

  // convenience getter for easy access to form fields
  get f() {
    return this.loginForm.controls;
  }

  initForm() {
    this.loginForm = this.fb.group({
      username: [
        '',
        Validators.compose([
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(10),
          Validators.pattern(this.regexIdentification),
        ]),
      ],
      password: [
        '',
        Validators.compose([
          Validators.required,
          Validators.minLength(6),
          Validators.maxLength(12),
          Validators.pattern(this.regexPassword),
        ]),
      ],
      recaptcha: [
        '',
        Validators.compose([
          Validators.required,
        ]),
      ]
    });
  }

  submit() {
    this.hasError = false;
    const loginSubscr = this.authService
      .login(this.authService.getUserAuth(this.f.username.value, this.f.password.value))
      .pipe(first())
      .subscribe((user: ILoginDTO | undefined) => {
        if (user) {
          this.router.navigate([this.returnUrl]);
        } else {
          this.hasError = true;
        }
      });
    this.unsubscribe.push(loginSubscr);
  }

  validateInput(event: KeyboardEvent, regex: RegExp) {
    const inputChar = event.key;

    if (!regex.test(inputChar) || inputChar.length > 20) {
      event.preventDefault();
    }
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  ngOnDestroy() {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}
