import {ChangeDetectorRef, Component, ViewChild} from '@angular/core';
import {CONSTANTS} from "../../common/const";
import {ContractTemplateComponent} from "./contract-template/contract-template.component";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {VerificationService} from "./services/verification.service";
import {InscriptionVerification} from "../../models/inscription/Inscription.model";
import {NgxSpinnerService} from "ngx-spinner";
import {User} from "../../models/auth/auth.model";
import {finalize} from "rxjs/operators";

@Component({
  selector: 'app-verification',
  templateUrl: './verification.component.html',
})
export class VerificationComponent {
  @ViewChild('templateComponent') templateComponent: ContractTemplateComponent;
  labels = CONSTANTS.verification;
  queryForm: FormGroup;
  isLoading: boolean = false;
  protected noResults: boolean;
  protected inscription: InscriptionVerification | null;
  protected user: User

  constructor(private fb: FormBuilder,
              private verificationService: VerificationService,
              private spinner: NgxSpinnerService,
              private cdr: ChangeDetectorRef) {
    this.queryForm = this.fb.group({
      identification: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(20)]],
    });
    this.user = this.verificationService.getUser();
  }

  getStatus() {
    this.isLoading = true;
    this.verificationService.getInscription(this.queryForm.value.identification).pipe(
      finalize(() => {
        this.isLoading = false;
        this.cdr.detectChanges();
      })
    ).subscribe({
      next: (response: InscriptionVerification) => {
        if (response) {
          this.inscription = response;
        } else {
          this.inscription = null;
          this.noResults = true;
        }
      },
    });
  }

  printContract() {
    this.spinner.show();
    this.verificationService.savePrinter(this.inscription?.scholarIdentification, this.inscription?.documentNumber)
      .pipe(
        finalize(() => {
            this.spinner.hide();
            this.cdr.detectChanges();
          }
        ))
      .subscribe(
        {
          next: (response) => {
            if (response) {
              this.templateComponent.printContract()
            }
          }
        }
      )

  }

  onIdentificationChange() {
    this.noResults = false;
    this.inscription = null;
  }

  newInscription() {
    this.inscription = null;
    this.queryForm.reset();
  }
}
