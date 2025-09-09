import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Catalog } from "../../../../models/inscription/Inscription.model";
import {CONSTANTS} from "../../../../common/const";
import {CatalogService} from "../../services/catalog.service";

@Component({
  selector: 'app-ethnic-self-id',
  templateUrl: './ethnic-self-id.component.html',
  styleUrl: './ethnic-self-id.component.scss'
})
export class EthnicSelfIdComponent implements OnInit {
  protected ethnicSelfIdOptions: Catalog[] = [];
  protected labels = CONSTANTS.register.ethnicSelfId;
  form: FormGroup;

  constructor(private fb: FormBuilder, private catalogService: CatalogService) {}

  ngOnInit() {
    this.form = this.fb.group({
      ethnicSelfId: ['', Validators.required]
    });
    this.catalogService.catalogs$.subscribe(catalogs => {
      if (catalogs) {
        this.ethnicSelfIdOptions = catalogs.ethnicSelfId || [];
      }
    });
  }

  get f() {
    return this.form.controls;
  }

  onSubmitStep() {
    this.form.markAllAsTouched();
    return {
      isValid: this.form.valid,
      payload: {
        ethnicSelfId: this.ethnicSelfIdOptions.find(option => option.id === this.form.value.ethnicSelfId)
      }
    }
  }
}
