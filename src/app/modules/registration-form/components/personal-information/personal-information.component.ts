import {Component, Input, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {CONSTANTS} from "../../../../common/const";
import {
  Catalog,
  GenderEnum,
  PartialInscriptionForm,
  PersonalInformation
} from "../../../../models/inscription/Inscription.model";
import {CatalogService} from "../../services/catalog.service";
import {GenderMapOptions} from "../../../../common/inscription-constants";

@Component({
  selector: 'app-personal-information',
  templateUrl: './personal-information.component.html',
  styleUrl: './personal-information.component.scss'
})
export class PersonalInformationComponent implements OnInit {
  @Input() personalInformation: PersonalInformation
  form: FormGroup
  protected readonly labels = CONSTANTS.register.personalInformation;
  protected maritalStatusOptions: Catalog[] = []
  protected genderIdentityOptions: Catalog[] = []

  constructor(private fb: FormBuilder, private catalogService: CatalogService) {
  }

  ngOnInit() {
    const gender = GenderMapOptions[this.personalInformation?.gender as keyof typeof GenderEnum] || GenderEnum.O;
    this.form = this.fb.group({
      identification: [{value: this.personalInformation?.identification, disabled: true}, [Validators.required]],
      lastName: [{value: this.personalInformation?.lastName, disabled: true}, [Validators.required]],
      firstName: [{value: this.personalInformation?.firstName, disabled: true}, [Validators.required]],
      nationality: [{value: this.personalInformation?.nationality?.name, disabled: true}, [Validators.required]],
      dateOfBirth: [{value: this.personalInformation?.dateOfBirth, disabled: true}, [Validators.required]],
      maritalStatus: [{value: null, disabled: true}, [Validators.required]],
      gender: [{value: gender, disabled: true}, [Validators.required]],
      genderIdentity: [null, [Validators.required]],
    })

    this.catalogService.catalogs$.subscribe(catalogs => {
      if (catalogs) {
        this.genderIdentityOptions = catalogs.genders || [];
        this.maritalStatusOptions = catalogs.maritalStatuses || [];
        const maritalStatus = this.maritalStatusOptions.find((option) =>
          option.auxCode === this.personalInformation?.maritalStatus
        );
        this.form.patchValue({
          maritalStatus: maritalStatus ? maritalStatus.name?.toUpperCase() : null
        });
      }
    });
  }

  get f() {
    return this.form.controls;
  }

  onSubmitStep(): PartialInscriptionForm {
    this.form.markAllAsTouched();
    return {
      isValid: this.form.valid,
      payload: {
        personalInformation: this.form.value,
      }
    }
  }

}
