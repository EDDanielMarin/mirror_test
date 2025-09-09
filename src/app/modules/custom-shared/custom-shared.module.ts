import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {AgreementsComponent} from "./components/agreements/agreements.component";
import {ModalsModule} from "../../_metronic/partials";
import {FormsModule} from "@angular/forms";



@NgModule({
  declarations: [AgreementsComponent],
  exports: [
    AgreementsComponent
  ],
  imports: [
    CommonModule,
    ModalsModule,
    FormsModule
  ]
})
export class CustomSharedModule { }
