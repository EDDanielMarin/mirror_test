import {Component, Input, OnInit} from '@angular/core';
import {AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators} from '@angular/forms';
import {CONSTANTS} from "../../../../common/const";
import {
  Catalog, ContactInformation,
  PartialInscriptionForm,
  SubCatalogsEnum
} from "../../../../models/inscription/Inscription.model";
import {CatalogService} from "../../services/catalog.service";
import {MapFieldToSearch} from "../../../../common/inscription-constants";

@Component({
  selector: 'app-contact-information',
  templateUrl: './contact-information.component.html',
  styleUrl: './contact-information.component.scss'
})
export class ContactInformationComponent implements OnInit {
  @Input() contactInformation!: ContactInformation;
  form: FormGroup;
  protected labels = CONSTANTS.register.placeResidence

  constructor(private fb: FormBuilder, private catalogService: CatalogService) {
  }

  provinceOptions: Catalog[] = [];
  townOptions: Catalog[] = [];
  cityOptions: Catalog[] = [];

  ngOnInit(): void {
    this.form = this.fb.group({
      country: [{value: this.labels.defaultCountry.toUpperCase(), disabled: true}, Validators.required],
      province: ['', Validators.required],
      city: ['', Validators.required],
      town: ['', Validators.required],
      neighborhood: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9 .,/-]*$'), Validators.maxLength(50)]],
      mainStreet: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9 .,/-]*$'), Validators.maxLength(50)]],
      secondaryStreet: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9 .,/-]*$'), Validators.maxLength(50)]],
      reference: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9 .,/-]*$'), Validators.maxLength(200)]],
      email: [{value: this.contactInformation.email, disabled: true}, [Validators.required, Validators.email, Validators.maxLength(50)]],
      homePhone: ['', [Validators.minLength(9), Validators.maxLength(9), Validators.pattern('^[0-9]*$'), this.noConsecutiveSameNumbers()]],
      cellPhone: ['', [Validators.required, Validators.maxLength(10), Validators.minLength(10), Validators.pattern('^[0-9]*$'), this.noConsecutiveSameNumbers()]]
    });
    this.catalogService.catalogs$.subscribe(catalogs => {
      if (catalogs) {
        this.provinceOptions = catalogs.provinces || [];
      }
    });
    this.form.get('province')?.valueChanges.subscribe(value => {
      this.getSubCatalogs(SubCatalogsEnum.CITY, value);
    });

    this.form.get('city')?.valueChanges.subscribe(value => {
      this.getSubCatalogs(SubCatalogsEnum.TOWN, value);
    });
  }

  noConsecutiveSameNumbers(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (value && /(\d)\1{4,}/.test(value)) {
        const errors = control?.errors || {};
        control.setErrors({ ...errors, consecutiveSameNumbers: true})
        return {consecutiveSameNumbers: true};
      }
      if (control.errors?.consecutiveSameNumbers) {
        delete control.errors.consecutiveSameNumbers
        const { consecutiveSameNumbers, ...otherErrors } = control.errors;
        return Object.keys(otherErrors).length ? otherErrors : null;
      }
      return null;
    };
  }

  get f() {
    return this.form.controls;
  }

  onSubmitStep(): PartialInscriptionForm {
    this.form.markAllAsTouched();
    return {
      isValid: this.form.valid,
      payload: {
        contactInformation: {...this.form.value, country: this.labels.defaultCountry, email: this.contactInformation.email},
      }
    }
  }

  getSubCatalogs(catalog: SubCatalogsEnum, option: string) {
    return this.catalogService.getSubCatalogs(catalog, option, MapFieldToSearch[catalog]).subscribe({
      next: (response) => {
        switch (catalog) {
          case SubCatalogsEnum.CITY:
            this.cityOptions = response;
            break;
          case SubCatalogsEnum.TOWN:
            this.townOptions = response;
            break;
          default:
            break;
        }
      },
      error: (error) => {
        console.error('Error fetching sub-catalog:', error);
      }
    });
  }

}
