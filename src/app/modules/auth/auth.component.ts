import {ChangeDetectorRef, Component, OnDestroy, OnInit} from '@angular/core';
import {CONSTANTS} from 'src/app/common/const';
import {finalize} from "rxjs/operators";
import {ProgramService} from "./services/pogram.service";
import {NgxSpinnerService} from "ngx-spinner";

@Component({
  selector: '<body[root]>',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
})
export class AuthComponent implements OnInit, OnDestroy {
  today: Date = new Date();

  protected readonly labels = CONSTANTS.auth;
  loading: boolean = false;
  unavailableProgram: boolean = false;

  constructor(private programService: ProgramService, private cdr: ChangeDetectorRef, private spinner: NgxSpinnerService,) {
  }

  ngOnInit(): void {
    this.spinner.show();
    this.loading = true;
    this.programService.getProgramStock().pipe(
      finalize(() => {
          this.loading = false;
          this.spinner.hide();
          this.cdr.detectChanges();
        }
      ))
      .subscribe({
        next: (response: { available: string }) => {
          this.loading = false;
          if (response.available !== 'true') {
            this.unavailableProgram = true;
            this.programService.removeProgramImage();

          }
        }
      })
  }

  ngOnDestroy() {
    // BODY_CLASSES.forEach((c) => document.body.classList.remove(c));
  }


  getImageNotAvailable() {
    return this.programService.getCurrentProgramNotAvailableImage();
  }
}
