import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {VerificationComponent} from "./verification.component";


const routes: Routes = [
  {
    path: 'print/contract',
    component: VerificationComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VerificationRoutingModule { }
