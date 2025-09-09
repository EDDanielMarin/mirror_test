
export interface PersonalInformation {
  firstName: string;
  lastName: string;
  fullName: string;
  nationality: {
    id: number;
    name: string;
  };
  identification: string;
  dateOfBirth?: string;
  maritalStatus: string;
  gender?: string;
  genderIdentity?: string;
}

export interface ContactInformation {
  province: string;
  city: string;
  town: string;
  neighborhood: string;
  mainStreet: string;
  secondaryStreet: string;
  reference: string;
  email: string;
  homePhone: string;
  cellPhone: string;
  country: string;
}

export interface InscriptionInformation {
  qrCode: string;
  acceptedTermsAndConditions: boolean;
  acceptedPrivacyPolicy?: boolean;
  finishedRegistration?: boolean;
  cooperatorName?: string;
  addressZonalCoordination?: string;
  currentDate?: string;
  budgetCertification1?: string;
  budgetCertification2?: string;
  budgetAmount1?: number;
  budgetAmount2?: number;
  budgetDate1?: string;
  budgetDate2?: string;
  coordinationZonal?: string;
  pointAttention?: string;
}

export interface Inscription {
  id: string;
  personalInformation: PersonalInformation;
  inscriptionInformation: InscriptionInformation;
  contactInformation: ContactInformation;
  ethnicSelfId: Catalog;
  programInformation?: {
    institution?: Catalog;
    zone?: Catalog;
    organization?: string;
    certification?: string;
    experience?: string;
  }
  currentStep: number;
}


export interface Catalog {
  id: number | string;
  name: string;
  auxCode: string;
}

export interface Catalogs {
  [key: string]: Catalog[];
}

export interface PartialInscriptionForm {
  payload: Partial<Inscription>,
  isValid: boolean;
}

export enum SubCatalogsEnum {
  CITY = 'CANT',
  TOWN = 'PARRO',
  PROGRAM = 'INSTPROG',
}

export enum CatalogFieldToSearchEnum {
  ID = 'id',
  IDS = 'idString',
  AUX_CODE = 'codigoAuxiliar',
}

export enum GenderEnum {
  'M' = 'HOMBRE',
  'F' = 'MUJER',
  'O' = 'OTRO',
}

export interface InscriptionVerification {
  courseDuration: string;
  addressZonalCoordination: string;
  budgetAmount1: number;
  budgetAmount2: number;
  budgetAmountCents1: string;
  budgetAmountCents2: string;
  budgetAmountLetters1: string;
  budgetAmountLetters2: string;
  budgetCertification1: string;
  budgetCertification2: string;
  budgetCode1: string;
  budgetCode2: string;
  budgetDate1: string; // ISO date string
  budgetDate2: string; // ISO date string
  coordinationZonal: string;
  currentDate: string;
  dateActionPersonal: string; // ISO date string
  dayLetters: string;
  documentDate: number; // Timestamp
  documentNumber: number;
  monthLetters: string;
  nameBidder: string;
  numberActionPersonal: string;
  scholarAddress: string;
  scholarCellphone: string;
  scholarCity: string;
  scholarEmail: string;
  scholarIdentification: string;
  scholarIdentificationType: string;
  scholarName: string;
  yearLetters: string;
  zonalCoordinationCity: string;
  zonalCoordinationNumber: string;
  zonalCoordinationPhone: string;
  zonalCoordinationOwner: string;
  zonalCoordinationRuc: string;
  identificationPrinter: string;
}
