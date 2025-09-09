import {CONSTANTS} from "./const";
import {CatalogFieldToSearchEnum, GenderEnum, SubCatalogsEnum} from "../models/inscription/Inscription.model";


export const GenderMapOptions = Object.keys(GenderEnum).reduce((acc, key) => {
  const enumKey = key as keyof typeof GenderEnum;
  acc[enumKey] = GenderEnum[enumKey];
  return acc;
}, {} as Record<keyof typeof GenderEnum, string>);

export const MapFieldToSearch: { [key in SubCatalogsEnum]: CatalogFieldToSearchEnum } = {
  [SubCatalogsEnum.CITY]: CatalogFieldToSearchEnum.AUX_CODE,
  [SubCatalogsEnum.TOWN]: CatalogFieldToSearchEnum.IDS,
  [SubCatalogsEnum.PROGRAM]: CatalogFieldToSearchEnum.IDS,
}

export const FormSteps = [
  {
    name: 'personal-information',
    label: CONSTANTS.register.generalDataTitle,
    description: CONSTANTS.register.generalDataDescription,
    step: 1,
  },
  {
    name: 'contact-information',
    label: CONSTANTS.register.contactInformationTitle,
    description: CONSTANTS.register.contactInformationDescription,
    step: 2,
  },
  {
    name: 'ethical-commitment',
    label: CONSTANTS.register.ethnicityTitle,
    description: CONSTANTS.register.ethnicityTitle,
    step: 3,
  },
  {
    name: 'program-information',
    label: CONSTANTS.register.programInformationTitle,
    description: CONSTANTS.register.programInformationDescription,
    step: 4,
  },
  // {
  //   name: 'confirmation',
  //   label: CONSTANTS.register.confirmationTitle,
  //   description: CONSTANTS.register.confirmationDescription,
  //   step: 4,
  // }
];
