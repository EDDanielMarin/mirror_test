import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { first } from 'rxjs/operators';
import { ICambioClaveDTO, ITipoDocumentoDTO, IUsuarioXIESDTO } from '../../../../models/auth/auth.model';
import { IES_CODE, CHANGE_PASSWORD_URL, CONSTANTS } from 'src/app/common/const';
import { environment } from 'src/environments/environment';
import { ROUTES } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { identificationValidation } from 'src/app/validators/identification.validator';
import { ReCaptchaV3Service } from 'ngx-captcha';

enum ErrorStates {
  NotSubmitted,
  HasError,
  NoError,
  ValidIdentification
}
export type UserXIesType = IUsuarioXIESDTO;

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss'],
})
export class ForgotPasswordComponent implements OnInit {
  forgotPasswordForm: FormGroup;
  errorState: ErrorStates = ErrorStates.NotSubmitted;
  errorStates = ErrorStates;
  isLoading = false;
  documentTypes: ITipoDocumentoDTO[] = [];
  user: IUsuarioXIESDTO;
  loadingTokenRecaptcha = false;

  protected readonly CHANGE_PASSWORD_URL = CHANGE_PASSWORD_URL;
  protected readonly labels = CONSTANTS.auth;
  protected readonly routes = ROUTES;

  // private fields
  private unsubscribe: Subscription[] = []; // Read more: => https://brianflove.com/2016/12/11/anguar-2-unsubscribe-observables/
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private spinner: NgxSpinnerService,
    private cdr: ChangeDetectorRef,
    private reCaptchaV3Service: ReCaptchaV3Service,
  ) {
    this.initForm();
    this.reCaptchaV3Service.execute(environment.recaptcha.siteKey, 'forgotpasword', (token) => {
      this.forgotPasswordForm.get('recaptcha')?.setValue(token);
    }, {
        useGlobalDomain: false
    });
  }

  ngOnInit(): void {
    this.getDocumentTypes()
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
    return this.forgotPasswordForm.controls;
  }

  initForm() {
    this.forgotPasswordForm = this.fb.group({
      documentType: [
        '',
        Validators.compose([
          Validators.required,
        ]),
      ],
      identification: [
        '',
        Validators.compose([
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(10),
          identificationValidation()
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
    if(this.errorState === ErrorStates.ValidIdentification) {
      this.sendEmail();
    } else {
      this.errorState = ErrorStates.NotSubmitted;
      const forgotPasswordSubscr = this.authService
        .forgotPassword(this.getDtoForSearchIdentification())
        .pipe(first())
        .subscribe({
          next: (result: IUsuarioXIESDTO) => {
            this.errorState = ErrorStates.ValidIdentification;
            this.user = result;
          },
          error: () => {
            this.errorState = ErrorStates.HasError
          }
        });
      this.unsubscribe.push(forgotPasswordSubscr);
    }
  }

  sendEmail() {
    const forgotPasswordSubscr = this.authService
      .sendEmail(this.getDtoForSendEmail())
      .pipe(first())
      .subscribe({
        next: () => {
          this.errorState = ErrorStates.NoError;
        },
        error: () => {
          this.errorState = ErrorStates.HasError
        }
      });
    this.unsubscribe.push(forgotPasswordSubscr);
  }

  getDocumentTypes() {
    const forgotPasswordSubscr = this.authService
      .getDocumentTypes()
      .pipe(first())
      .subscribe({
        next: (result: ITipoDocumentoDTO[]) => {
          this.documentTypes = result;
        },
        error: () => {
          this.errorState = ErrorStates.HasError
        }
      });
    this.unsubscribe.push(forgotPasswordSubscr);
  }

  getDtoForSendEmail(): ICambioClaveDTO {
    return {
      claveNueva: '',
      confirmacionClaveNueva: '',
      identificacion: '',
      identificacionEncriptada: false,
      urlCambioClave: `${window.location.origin}/auth/new-password/`,
      usuarioXIESDTO: this.user,
    }
  }

  getDtoForSearchIdentification(): IUsuarioXIESDTO {
    return {
      usuarioID: '',
      cedula: this.f.identification.value,
      clave: '',
      email: '',
      ies: IES_CODE,
      nombres: '',
      apellidos: '',
      pin: '',
      tipoDocumento: this.documentTypes.find(x => x.id === this.f.documentType.value) || null,
      confirmacionPin: '',
      transemail: '',
      fechaNacimiento: new Date(),
      pais: 0,
      bloqueaNombres: true,
      estadoCivil: '',
      nacionalidad: '',
      sexo: '',
      estadoWS: '',
      genero: '',
      nombreCompleto: '',
    }
  }
}
