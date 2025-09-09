import { Component, OnInit, OnDestroy, ChangeDetectorRef, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Subscription, Observable, first } from 'rxjs';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { browserLocalStorageKey, CONSTANTS, MARITAL_STATUS, publicIpLocalStorageKey, REGEX_FORMAT_EMAIL, REGEX_FORMAT_PASSWORD, ROUTES, tokenLocalStorageKey } from 'src/app/common/const';
import { identificationValidation } from 'src/app/validators/identification.validator';
import { matchFields } from 'src/app/validators/match-fields.validator';
import { ReCaptchaV3Service } from 'ngx-captcha';
import { environment } from 'src/environments/environment';
import {
  AccountUser,
  CheckUser,
  ILoginDTO,
  ILoginRequestDTO,
  ITipoDocumentoDTO,
  IUsuarioXIESDTO, Program,
  User
} from '../../../../models/auth/auth.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { DatePipe } from '@angular/common';
import { SweetAlertOptions } from 'sweetalert2';
import { fullNameValidation } from 'src/app/validators/complete-name.validator';
import { signUpAgreement, labelSignUpCheckbox, titleSingUp } from "../../../../common/signup-agreements-constants";
import { ToastrService } from 'ngx-toastr';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';
import {ProgramService} from "../../services/pogram.service";

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.scss'],
})
export class RegistrationComponent implements OnInit, OnDestroy {
  registrationForm: FormGroup;
  hasError: boolean;
  isLoading: boolean;
  isLoading$: Observable<boolean>;
  labels = CONSTANTS.registration;
  routes = ROUTES;
  documentTypes: ITipoDocumentoDTO[] = [];
  messageOptions: SweetAlertOptions = {buttonsStyling: false};
  showPassword = {
    password: false,
    confirmPassword: false,
    pin: false,
  };
  userData: IUsuarioXIESDTO | undefined;
  accountUser: AccountUser  | undefined;
  modalTerms = false;
  terms =  signUpAgreement
  labelCheckbox = labelSignUpCheckbox
  modalTitle = titleSingUp
  @ViewChild('confirmationAlert')
  public readonly confirmationAlert!: SwalComponent;
  // private fields
  private unsubscribe: Subscription[] = []; // Read more: => https://brianflove.com/2016/12/11/anguar-2-unsubscribe-observables/
  protected currentProgramTerms: string = '';
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private reCaptchaV3Service: ReCaptchaV3Service,
    private spinner: NgxSpinnerService,
    private cdr: ChangeDetectorRef,
    private datepipe: DatePipe,
    private toastr: ToastrService,
    private programService: ProgramService
  ) {
    this.isLoading$ = this.authService.isLoading$;
    // redirect to home if already logged in
    const auth = this.authService.getVariableFromLocalStorage<string>(tokenLocalStorageKey);
    if (auth) {
      this.router.navigate(['/']);
    } else {
      this.reCaptchaV3Service.execute(environment.recaptcha.siteKey, 'register', (token) => {
        this.registrationForm.get('recaptcha')?.setValue(token);
      }, {
          useGlobalDomain: false
      });
    }
    this.acceptTermsCallback = this.acceptTermsCallback.bind(this);
  }

  ngOnInit(): void {
    this.initForm();
    this.getDocumentTypes();
    this.authService.isLoading$.subscribe(isLoading => {
      this.isLoading = isLoading;
      if (isLoading) {
        this.spinner.show();
      } else {
        this.spinner.hide();
      }
      this.cdr.detectChanges();
    });
    this.registrationForm.get('password')?.valueChanges.subscribe(() => {
      this.registrationForm.get('confirmPassword')?.updateValueAndValidity();
    });
    this.registrationForm.get('emailAddress')?.valueChanges.subscribe(() => {
      this.registrationForm.get('confirmEmailAddress')?.updateValueAndValidity();
    });
    const programKey = this.programService.getCurrentProgram()?.key || '';
    this.currentProgramTerms = this.terms[programKey as keyof typeof this.terms] || '';
  }

  get getCurrentProgram(): Program  {
    return this.programService.getCurrentProgram() as Program;
  }

  getDocumentTypes() {
      const registrationSubscr = this.authService
        .getDocumentTypes()
        .pipe(first())
        .subscribe({
          next: (result: ITipoDocumentoDTO[]) => {
            this.documentTypes = result;
            this.registrationForm.patchValue({
              identificationType: result?.[0]?.id,
            });
          },
        });
      this.unsubscribe.push(registrationSubscr);
  }

  getInformationFromUser() {
    const registrationSubscr = this.authService
        .getInformationOfUser(this.buildCheckUser())
        .pipe(first())
        .subscribe({
          next: (result: AccountUser | undefined) => {
            this.accountUser = result;
            this.userData = result?.user;
            if(this.userData?.bloqueaNombres) {
              this.registrationForm.get('name')?.disable();
              this.registrationForm.get('lastName')?.disable();
            } else {
              this.registrationForm.get('name')?.enable();
              this.registrationForm.get('lastName')?.enable();
            }
            this.registrationForm.patchValue({
              name: this.userData?.nombres,
              lastName: this.userData?.apellidos,
              maritalStatus: MARITAL_STATUS[this.userData?.estadoCivil || ''],
              birthdate: this.datepipe.transform(this.userData?.fechaNacimiento, 'dd/MM/yyyy'),
              sex: this.userData?.sexo,
              fullName: this.userData?.nombreCompleto,
            });
          },
        });
      this.unsubscribe.push(registrationSubscr);
  }

  createPin() {
    if(this.userData) {
      this.userData.email = this.f.emailAddress.value;
      const registrationSubscr = this.authService
        .createPin(this.userData)
        .pipe(first())
        .subscribe({
          next: (result: IUsuarioXIESDTO | undefined | string) => {
            if(this.userData && result && typeof result === 'object') {
              this.userData.pin = result.pin;
              this.toastr.info(this.labels.messages.messagePin, this.labels.messages.titlePin);
            } else if(result && typeof result === 'string' && result === '312') {
              this.duplicatedEmail(true)
            } else {
              this.duplicatedEmail(false)
            }
          },
        });
      this.unsubscribe.push(registrationSubscr);
    }
  }

  acceptTermsCallback = () => {
    this.modalTerms = false;
    this.registrationForm.get('agree')?.setValue(true);
    return Promise.resolve(true);
  }
  // convenience getter for easy access to form fields
  get f() {
    return this.registrationForm.controls;
  }

  togglePassword(key: 'password' | 'confirmPassword' | 'pin'): void {
    this.showPassword[key] = !this.showPassword[key];
  }

  initForm(): void {
      this.registrationForm = this.fb.group(
        {
          identificationType: [
            '',
            [Validators.required]
          ],
          identification: [
            '',
            [
              Validators.required,
              Validators.minLength(10),
              Validators.maxLength(10),
              identificationValidation(),
            ]
          ],
          fullName: [
            ''
          ],
          lastName: [
            '',
            [
              Validators.required,
              Validators.maxLength(100),
            ]
          ],
          name: [
            '',
            [
              Validators.required,
              Validators.maxLength(100),
            ]
          ],
          birthdate: [
            '',
            [
              Validators.required,
            ]
          ],
          maritalStatus: [
            '',
            [Validators.required]
          ],
          sex: [
            '',
            [Validators.required]
          ],
          emailAddress: [
            '',
            [
              Validators.required,
              // eslint-disable-next-line no-useless-escape
              Validators.pattern(REGEX_FORMAT_EMAIL),
              Validators.maxLength(100),
            ]
          ],
          confirmEmailAddress: [
            '',
            [
              Validators.required,
              matchFields('emailAddress')
            ]
          ],
          password: [
            '',
            [
              Validators.required,
              Validators.minLength(6),
              Validators.maxLength(12),
              Validators.pattern(REGEX_FORMAT_PASSWORD)
            ]
          ],
          confirmPassword: [
            '',
            [
              Validators.required,
              matchFields('password')
            ],
          ],
          pin: [
            '',
            [
              Validators.required,
            ],
          ],
          agree: [
            false,
            [
              Validators.requiredTrue,
            ],
          ]
        },
        { validators: fullNameValidation() }
      );
  }

  clearForm(value: string): void {
    this.registrationForm.reset({
      identificationType: value,
      identification: '',
      lastName: '',
      name: '',
      birthdate: '',
      gender: '',
      maritalStatus: '',
      emailAddress: '',
      confirmEmailAddress: '',
      password: '',
      confirmPassword: '',
      sex: '',
    });
    if(!value) {
      window.location.reload();
    }
    this.userData = undefined;
  }

  submit() {
    if(this.userData) {
      this.userData.clave = this.f.password.value;
      this.userData.email = this.f.emailAddress.value;
      this.userData.confirmacionPin = this.f.pin.value;
      const registrationSubscr = this.authService
        .createAccount(this.userData)
        .pipe(first())
        .subscribe((user: IUsuarioXIESDTO | string | undefined) => {
          if (user && typeof user === 'object') {
            this.login();
          } else if(user === '307') {
            this.invalidPin(true);
          } else {
            this.invalidPin(false);
          }
      });
      this.unsubscribe.push(registrationSubscr);
    }
  }

  login() {
    this.hasError = false;
    const loginSubscr = this.authService
      .login(this.getUserCredentials())
      .pipe(first())
      .subscribe((user: ILoginDTO | undefined) => {
        if (user) {
          this.router.navigate([ROUTES.register.form.path]);
        } else {
          this.hasError = true;
        }
      });
    this.unsubscribe.push(loginSubscr);
  }

  duplicatedEmail(alreadyExist: boolean) {
    const emailControl = this.registrationForm.get('emailAddress');
    const currentErrors = emailControl?.errors || {};
    if (alreadyExist) {
      emailControl?.setErrors({ ...currentErrors, duplicatedEmail: true });
    } else {
      if(currentErrors.duplicatedEmail) {
        delete currentErrors.duplicatedEmail
      }
      emailControl?.setErrors(Object.keys(currentErrors).length ? currentErrors : null);
    }
  }

  invalidPin(isInvalid: boolean) {
    const pinControl = this.registrationForm.get('pin');
    const currentErrors = pinControl?.errors || {};
    if (isInvalid) {
      pinControl?.setErrors({ ...currentErrors, invalidPin: true });
    } else {
      if(currentErrors.invalidPin) {
        delete currentErrors.invalidPin
      }
      pinControl?.setErrors(Object.keys(currentErrors).length ? currentErrors : null);
    }
  }

  fireUpdate() {
    if (this.registrationForm.valid) {
      this.confirmationAlert.fire()
    } else {
      this.toastr.warning(this.labels.alertMessage, this.labels.alertMessageTitle);
    }
  }

  get user (): User {
    return {
      identification: this.f.identification.value,
      name: this.f.name.value,
      lastName: this.f.lastName.value,
    } as User;
  }

  getUserCredentials(): ILoginRequestDTO {
      const ip = this.authService.getVariableFromLocalStorage<string>(publicIpLocalStorageKey) || '';
      const browser = this.authService.getVariableFromLocalStorage<string>(browserLocalStorageKey) || '';
      return {
        identificacion: this.userData?.cedula || '',
        password: this.userData?.clave || '',
        ip: ip,
        navegador: browser
      }
  }

  buildCheckUser(): CheckUser {
    return {
      identification: this.f.identification.value,
      identificationType: this.f.identificationType.value,
    }
  }

  showTerms() {
    this.modalTerms = true;
  }

  ngOnDestroy() {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }

}
