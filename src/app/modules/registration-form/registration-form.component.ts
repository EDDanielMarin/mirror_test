import {ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {BehaviorSubject} from "rxjs";
import {CONSTANTS} from "../../common/const";
import {InscriptionService} from "./services/inscription.service";
import {Inscription, PartialInscriptionForm} from "../../models/inscription/Inscription.model";
import {Program, User} from "../../models/auth/auth.model";
import {AuthService} from "../auth";
import {NgxSpinnerService} from "ngx-spinner";
import {FormSteps} from "../../common/inscription-constants";
import {PersonalInformationComponent} from "./components/personal-information/personal-information.component";
import {SwalComponent} from "@sweetalert2/ngx-sweetalert2";
import {SweetAlertOptions} from "sweetalert2";
import {ToastrService} from "ngx-toastr";
import {ContactInformationComponent} from "./components/contact-information/contact-information.component";
import {EthnicSelfIdComponent} from "./components/ethnic-self-id/ethnic-self-id.component";
import {CatalogService} from "./services/catalog.service";
import {ProgramInformationComponent} from "./components/program-information/program-information.component";
import {ConfirmationComponent} from "./components/confirmation/confirmation.component";
import {
  labelResponsibilityAgreementCheckbox,
  responsibilityAgreement, titleResponsibilityAgreement
} from "../../common/responsability-agreements-constants";
import {ProgramService} from "../auth/services/pogram.service";

@Component({
  selector: 'app-registration-form',
  templateUrl: './registration-form.component.html',
})
export class RegistrationFormComponent implements OnInit {
  currentStep$: BehaviorSubject<number> = new BehaviorSubject(1);
  isCurrentFormValid$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(
    false
  );
  protected readonly labels = CONSTANTS.register
  protected inscription: Inscription;
  protected user: User;
  protected acceptedAgreements: boolean = false;
  protected formSteps = FormSteps;
  protected messageOptions: SweetAlertOptions = {buttonsStyling: false, heightAuto: false};
  protected currentFormData: Partial<Inscription>
  terms = responsibilityAgreement;
  protected currentProgramTerms: string = '';
  labelCheckbox = labelResponsibilityAgreementCheckbox;
  modalTitle = titleResponsibilityAgreement;
  termsAndConditionsAccepted: boolean = false;

  @ViewChild('personalInformationForm') personalInformationForm: PersonalInformationComponent;
  @ViewChild('contactInformationForm') contactInformationForm: ContactInformationComponent;
  @ViewChild('ethnicSelfIdForm') ethnicSelfIdForm: EthnicSelfIdComponent;
  @ViewChild('programInformationForm') programInformationForm: ProgramInformationComponent;
  @ViewChild('confirmationForm') confirmationForm?: ConfirmationComponent;

  @ViewChild('confirmationAlert')
  public readonly confirmationAlert!: SwalComponent;

  constructor(private inscriptionService: InscriptionService,
              private authService: AuthService,
              private spinner: NgxSpinnerService,
              private toastr: ToastrService,
              private catalogService: CatalogService,
              private programService: ProgramService,
              private cdr: ChangeDetectorRef) {
  }

  ngOnInit(): void {
    this.fetchInscription();
    this.catalogService.catalogsUpdated.subscribe(() => {
      this.cdr.detectChanges();
    });
    const programKey = this.currentProgram?.key;
    this.currentProgramTerms = this.terms[programKey as keyof typeof this.terms] || '';
  }

  get currentProgram(): Program {
    return this.programService.getCurrentProgram() as Program;
  }

  getCatalogs(step: number) {
    this.catalogService.getOptionsCatalog(step).subscribe();
  }

  fetchInscription() {
    this.spinner.show();
    this.inscriptionService.getUserInformation().subscribe(
      {
        next: (inscription) => {
          this.inscription = inscription;
          this.acceptedAgreements = this.inscription.inscriptionInformation.acceptedTermsAndConditions;
          this.currentStep$.next(this.inscription.currentStep + 1);
          this.getCatalogs(this.inscription.currentStep)
          this.user = this.authService.getUser() as User;
          this.cdr.detectChanges();
          this.spinner.hide();
        },
        error: (error) => {
          console.error('Error fetching user information', error);
        },
        complete: () => {
          this.spinner.hide();
        }
      }
    )
  }

  validateInscription() {
    this.spinner.show();
    this.inscriptionService.validateInscription().subscribe({
      next: (validation) => {
        const inscription = {...this.inscription};
        inscription.inscriptionInformation.qrCode = validation.qrCode;
        this.inscription = inscription;
        this.cdr.detectChanges();
        setTimeout(() => {
          this.confirmationForm?.onPrintTemplate()
          this.spinner.hide();
        }, 300)
      },
      error: (error) => {
        console.error('Error validating inscription', error);
      },
      complete: () => {
        this.spinner.hide();
      }
    })
  }


  updateInscription = () => {
    let stepForm: PartialInscriptionForm | undefined;
    switch (this.currentStep$.value) {
      case 1:
        stepForm = this.personalInformationForm.onSubmitStep()
        break
      case 2:
        stepForm = this.contactInformationForm.onSubmitStep()
        break
      case 3:
        stepForm = this.ethnicSelfIdForm.onSubmitStep()
        break;
      case 4:
        stepForm = this.programInformationForm.onSubmitStep()
        break;
      default:
        stepForm = undefined
        return;
    }
    if (stepForm) {
      this.handleNexStep(stepForm)
    }
  }

  acceptTermsCallback = async () => {
    await this.spinner.show()
    const result = await this.inscriptionService.acceptTermsAndConditions()
    await this.spinner.hide()
    this.acceptAgreements(true)
    return result;
  }

  handleNexStep(resultStep: PartialInscriptionForm) {
    if (resultStep.isValid) {
      this.currentFormData = resultStep.payload;
      this.confirmationAlert.fire()
    } else {
      this.isCurrentFormValid$.next(false);
      this.toastr.warning(this.labels.alertMessage, this.labels.alertMessageTitle);
    }
  }

  async nextStep() {
    const currentStep = this.currentStep$.value;
    this.spinner.show();
    this.inscriptionService.saveInscription(this.currentFormData, currentStep).subscribe({
      next: (response) => {
        if (response) {
          if (this.currentStep$.value === this.formsCount -1) {
            this.fetchInscription()
          } else {
            this.getCatalogs(this.currentStep$.value)
          }
          this.toastr.success(this.labels.successMessage, this.labels.successMessageTitle);
          const nextStep = this.currentStep$.value + 1;
          this.currentStep$.next(nextStep);
          if (nextStep > this.formsCount) {
            return;
          }
          this.spinner.hide();
        }
      },
      error: (error) => {
        console.error('Error saving inscription', error);
        this.spinner.hide();
      },
    })
  }

  get formsCount(): number {
    return this.formSteps.length + 1;
  }

  acceptAgreements($event: boolean) {
    if ($event) {
      this.fetchInscription()
    }
  }

  fireUpdate() {
    this.nextStep()
  }
}
