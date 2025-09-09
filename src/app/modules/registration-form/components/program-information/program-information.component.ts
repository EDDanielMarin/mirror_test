import {Component, OnDestroy, OnInit} from '@angular/core';
import {AbstractControl, FormBuilder, FormGroup, Validators} from "@angular/forms";
import {CONSTANTS} from "../../../../common/const";
import {CatalogService} from "../../services/catalog.service";
import {Catalog} from "../../../../models/inscription/Inscription.model";
import {Subscription} from "rxjs/internal/Subscription";

@Component({
  selector: 'app-program-information',
  templateUrl: './program-information.component.html',
  styleUrl: './program-information.component.scss'
})
export class ProgramInformationComponent implements OnInit, OnDestroy{
  form: FormGroup;
  protected labels = CONSTANTS.register.programInformation;
  protected zoneOptions: Catalog[] = [];
  protected institutionOptions: Catalog[] = [];
  private subscription?: Subscription;
  constructor(private fb: FormBuilder, private catalogService: CatalogService) {}
  ngOnInit(): void {
    this.form = this.fb.group({
      institution: [{value: '', disabled: true}, Validators.required],
      zone: ['', this.conditionalZoneValidator()],
      certification: ['', Validators.required],
      experience: ['', Validators.required],
      hasOrganization: [false, Validators.required],
      organization: ['', this.conditionalOrganizationValidator()],
    });
    const subscription = this.form.get('hasOrganization')?.valueChanges.subscribe(() => {
      this.form.get('organization')?.updateValueAndValidity();
    });
    this.catalogService.catalogs$.subscribe(catalogs => {
      if (catalogs) {
        this.zoneOptions = catalogs.zones || [];
        this.institutionOptions = catalogs.institutions || [];
        if (this.institutionOptions?.length > 0) {
          this.form.patchValue({
            institution: this.institutionOptions[0].id
          });
        }
      }
    });
  }

  private conditionalZoneValidator()
  {
    return (control: AbstractControl) => {
      const shouldBeRequired = this.zoneOptions.length > 0;
      if (shouldBeRequired) {
        return Validators.required(control);
      }
      return null;
    };
  }

  private conditionalOrganizationValidator() {
    return (control: AbstractControl) => {
      const hasOrganization = this.form?.get('hasOrganization')?.value;
      if (hasOrganization) {
        return Validators.required(control);
      }
      return null;
    };
  }


  onSubmitStep() {
    this.form.markAllAsTouched();
    return {
      isValid: this.form.valid,
      payload: {
        programInformation: {
          zone: this.zoneOptions.find(option => option.id.toString() === this.form.value.zone?.toString()),
          institution: this.institutionOptions[0], // always the first institution is selected, due disabled
          certification: this.form.value.certification,
          experience: this.form.value.experience,
          organization: this.form.value.organization,
        }
      }
    }
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

}
