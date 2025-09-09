import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { Subscription } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { first } from 'rxjs/operators';
import { ICambioClaveDTO, IUsuarioXIESDTO, ShowPassword } from '../../../../models/auth/auth.model';
import { ActivatedRoute, Router } from '@angular/router';
import { IES_CODE, CONSTANTS, REGEX_PASSWORD, REGEX_URL, ROUTES } from 'src/app/common/const';
import { passwordMatchValidator } from 'src/app/validators/password-mismatch.validator';
import { NgxSpinnerService } from 'ngx-spinner';
import { passwordValidator } from 'src/app/validators/password.validator';
import { environment } from 'src/environments/environment';
import { ReCaptchaV3Service } from 'ngx-captcha';

enum ErrorStates {
  NotSubmitted,
  HasError,
  NoError,
}

export type UserXIesType = IUsuarioXIESDTO | string;
export type Keys = "password" | "newPassword";

@Component({
  selector: 'app-new-password',
  templateUrl: './new-password.component.html',
  styleUrls: ['./new-password.component.scss'],
})
export class NewPasswordComponent implements OnInit {
  newPasswordForm: FormGroup;
  errorState: ErrorStates = ErrorStates.NotSubmitted;
  errorStates = ErrorStates;
  isLoading: boolean = false;
  key: string = '';
  loadingTokenRecaptcha = false;
  showChecklist: boolean = false;
  showPassword: ShowPassword = {
    password: false,
    newPassword: false,
  };

  protected readonly labels = CONSTANTS.auth;
  protected readonly routes = ROUTES;
  protected readonly regexPassword = REGEX_PASSWORD;
  protected readonly regexUrl = REGEX_URL;


  // private fields
  private unsubscribe: Subscription[] = []; // Read more: => https://brianflove.com/2016/12/11/anguar-2-unsubscribe-observables/

  get password(): FormControl {
    return this.newPasswordForm.get('password') as FormControl;
  }

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private spinner: NgxSpinnerService,
    private reCaptchaV3Service: ReCaptchaV3Service,
  ) {
    this.key = this.route.snapshot.paramMap.get('id') || '';
    this.initForm();
    this.reCaptchaV3Service.execute(environment.recaptcha.siteKey, 'newPassword', (token) => {
      this.newPasswordForm.get('recaptcha')?.setValue(token);
    }, {
        useGlobalDomain: false
    });
  }

  ngOnInit(): void {
    this.validateUrl()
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

  togglePassword(field: Keys): void {
    this.showPassword[field] = !this.showPassword[field];
  }

  validateUrl(){
    const patt = new RegExp(this.regexUrl);
    if(!patt.test(this.key)){
      this.errorState = ErrorStates.HasError
    }
  }

  // convenience getter for easy access to form fields
  get f() {
    return this.newPasswordForm.controls;
  }

  initForm() {
    this.newPasswordForm = this.fb.group({
      password: [
        '',
        Validators.compose([
          Validators.required,
          passwordValidator,
        ]),
      ],
      confirmPassword: [
        '',
        Validators.compose([
          Validators.required,
          Validators.minLength(6),
          Validators.maxLength(12),
          passwordMatchValidator,
        ]),
      ],
      recaptcha: [
        '',
        Validators.compose([
          Validators.required,
        ]),
      ]
    },
    { validators: passwordMatchValidator() }
    );
  }

  get passwordMismatch() {
    return this.newPasswordForm.hasError('passwordMismatch');
  }

  hasError(errorName: string): boolean {
    return this.password.errors?.[errorName] ?? false;
  }

  submit() {
    this.errorState = ErrorStates.NotSubmitted;
    const forgotPasswordSubscr = this.authService
      .changePassword(this.getDtoForChangePassword())
      .pipe(first())
      .subscribe({
        next: (result: ICambioClaveDTO) => {
          this.router.navigate([ROUTES.auth.login.path], {
            queryParams: {},
          });
          this.errorState = result ? ErrorStates.NoError : ErrorStates.HasError;
        },
      });
    this.unsubscribe.push(forgotPasswordSubscr);
  }

  validateInput(event: KeyboardEvent, regex: RegExp) {
    const inputChar = event.key;

    if (!regex.test(inputChar) || inputChar.length > 20) {
      event.preventDefault();
    }
  }

  getDtoForChangePassword(): ICambioClaveDTO {
    return {
      claveNueva: this.f.password.value,
      confirmacionClaveNueva: this.f.confirmPassword.value,
      identificacion: this.key,
      identificacionEncriptada: true,
      urlCambioClave: '',
      usuarioXIESDTO: {
        apellidos: '',
        bloqueaNombres: false,
        cedula: '',
        clave: '',
        confirmacionPin: '',
        email: '',
        estadoCivil: '',
        estadoWS: '',
        fechaNacimiento: new Date(),
        genero: '',
        ies: IES_CODE,
        nacionalidad: '',
        nombres: '',
        pais: 0,
        pin: '',
        sexo: '',
        tipoDocumento: null,
        transemail: '',
        usuarioID: '',
        nombreCompleto: '',
      },
    }
  }
}
