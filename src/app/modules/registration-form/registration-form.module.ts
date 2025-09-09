import {NgModule} from '@angular/core';
import {CommonModule, NgOptimizedImage} from '@angular/common';
import {RegistrationFormComponent} from "./registration-form.component";
import {RegistrationFormRoutingModule} from "./registration-form-routing.module";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {SharedModule} from "../../_metronic/shared/shared.module";
import {PersonalInformationComponent} from "./components/personal-information/personal-information.component";
import {ContactInformationComponent} from "./components/contact-information/contact-information.component";
import {ProgramInformationComponent} from "./components/program-information/program-information.component";
import {ConfirmationComponent} from "./components/confirmation/confirmation.component";
import {InlineSVGModule} from "ng-inline-svg-2";
import {ModalsModule} from "../../_metronic/partials";
import {SweetAlert2Module} from "@sweetalert2/ngx-sweetalert2";
import {EthnicSelfIdComponent} from "./components/ethnic-self-id/ethnic-self-id.component";
import {NgbDropdown, NgbTooltipModule} from "@ng-bootstrap/ng-bootstrap";
import {ResolutionTemplateComponent} from "./components/resolution-template/resolution-template.component";
import {CustomSharedModule} from "../custom-shared/custom-shared.module";
import {QRCodeComponent} from "angularx-qrcode";


@NgModule({
  declarations: [
    RegistrationFormComponent,
    PersonalInformationComponent,
    ContactInformationComponent,
    ProgramInformationComponent,
    ConfirmationComponent,
    EthnicSelfIdComponent,
    ResolutionTemplateComponent
  ],
    imports: [
        CommonModule,
        RegistrationFormRoutingModule,
        FormsModule,
        SharedModule,
        ReactiveFormsModule,
        InlineSVGModule,
        ModalsModule,
        SweetAlert2Module,
        NgOptimizedImage,
        NgbDropdown,
        NgbTooltipModule,
        CustomSharedModule,
        QRCodeComponent,
    ]
})
export class RegistrationFormModule {
}
