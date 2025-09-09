import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {VerificationComponent} from "./verification.component";
import {VerificationRoutingModule} from "./verification-routing.module";
import {ContractTemplateComponent} from "./contract-template/contract-template.component";
import {VerificationService} from "./services/verification.service";
import {ReactiveFormsModule} from "@angular/forms";



@NgModule({
  declarations: [VerificationComponent, ContractTemplateComponent],
  imports: [
    CommonModule,
    VerificationRoutingModule,
    ReactiveFormsModule
  ],
  providers: [VerificationService],
})
export class VerificationModule { }
