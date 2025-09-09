import {Component, ElementRef, Input, OnInit, ViewChild} from '@angular/core';
import {CONSTANTS, ProgramsKey} from "../../../../common/const";
import {Inscription} from "../../../../models/inscription/Inscription.model";
import {ResolutionTemplateComponent} from "../resolution-template/resolution-template.component";
import {ProgramService} from "../../../auth/services/pogram.service";
import {Program, User} from "../../../../models/auth/auth.model";
import {AuthService} from "../../../auth";
import {
  termsAndConditions,
  termsAndConditionsLabel,
  termsAndConditionsTitle
} from "../../../../common/terms-conditions-constants";

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.component.html',
  styleUrl: './confirmation.component.scss'
})
export class ConfirmationComponent implements OnInit {
  @Input() inscription!: Inscription
  protected labels = CONSTANTS.register.confirmation;
  @ViewChild('printSection') printSection: ResolutionTemplateComponent;
  date = new Date();
  attentionPoints: string[]
  modalTerms = false;
  termsAccepted = false;
  user: User | undefined;
  currentProgramTerms: string = '';
  labelCheckbox: string = termsAndConditionsLabel
  modalTitle: string = termsAndConditionsTitle;
  terms = termsAndConditions;

  constructor(private programService: ProgramService, private authService: AuthService) {
  }

  get currentProgram() {
    return this.programService.getCurrentProgram() as Program;
  }

  get requireCooperation() {
    return this.currentProgram?.key === ProgramsKey.BECAUSE_HE_IS_NICE
  }

  ngOnInit(): void {
    if(this.inscription && this.inscription.inscriptionInformation.pointAttention) {
      this.attentionPoints = this.inscription.inscriptionInformation.pointAttention.split('|')
    }
    const programKey = this.currentProgram?.key;
    this.currentProgramTerms = this.terms[programKey as keyof typeof this.terms] || '';

  }

  onPrintTemplate() {
    this.printSection.print();
  }

  acceptTermsCallback = () => {
    this.modalTerms = false;
    this.termsAccepted = true;
  }

  showTerms() {
    this.user = this.authService.getUser() as User;
    this.modalTerms = true;

  }
}
