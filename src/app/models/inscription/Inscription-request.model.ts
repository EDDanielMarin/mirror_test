// models for the interaction with the API
import {ILoginDTO, ITipoDocumentoDTO} from "../auth/auth.model";
import {InscriptionVerification} from "./Inscription.model";


export interface ICatalogo {
  id: number;
  nombre: string;
  codigoAuxiliar: string;
  idString: string;
}

export class DetalleParametro {
  id: number;
  descripcion: string;
  orden: number;
  detalle: string;
  codigoAlterno: string;
}


export interface ICatalogosInscripcion {
  listadoAutoidentificacion: ICatalogo[];
  listadoProvincias: ICatalogo[];
  listadoCantones: ICatalogo[];
  listadoParroquias: ICatalogo[];
  listadoCantonesNac: ICatalogo[];
  listadoParroquiasNac: ICatalogo[];
  listadoEstadoCivil: ICatalogo[];
  listadoGenero: DetalleParametro[];
  listadoTiposDocumento: ITipoDocumentoDTO[];
  listadoProgramas: ICatalogo[];
  listadoZonales:  ICatalogo[],

}


// ========================
// models for the interaction with the API


export interface IFichasInscripcion {
  idPaisReside?: number;
  idParroquiaReside?: string;
  prefijoResidencia?: string;
  telefono?: string;
  celular?: string;
  sexo?: number;
  barrioSector?: string;
  callePrincipal?: string;
  numCasa?: string;
  calleSecundaria?: string;
  paramIns?: number;
  paramIns2?: number;
  paisReside?: string;
  autoidentificacion?: string;
  nacionalidadExtranjera?: string;
  indice?: number;
  nacionalidad?: string;
  genero?: number;
  idProgram?: number;
  idPadreProg?: number;
  cuposPr?: number;
  nombrePr?: string;
  fechaAceptacionCondiciones?: string;

}


export interface IInscriptionRequestDTO {
  dinamycDataAggrementSlot: {
    addressZonalCoordination: string;
    nameBidder: string;
    budgetCertification1: string;
    budgetCertification2: string;
    budgetAmount1: number;
    budgetAmount2: number;
    budgetDate1: string;
    budgetDate2: string;
    currentDate: string;
    coordinationZonal: string;
    pointAttention: string;
  };
  usuarioLogueado: ILoginDTO;
  inscripcion: IFichasInscripcion;
  nombreCompleto: string;
  apellidos: string;
  nombres: string;
  fechaNacimiento: string;
  estadoCivil: string;
  email: string;
  certificado: string;
  residencia: string;
  pueblo: ICatalogo;
  etnia: ICatalogo;
  provincia: ICatalogo;
  canton: ICatalogo;
  parroquia: ICatalogo;
  pais: ICatalogo;
  consulado: ICatalogo;
  genero: DetalleParametro;
  ip: string;
  navegador: string;
  acuerdos: boolean;
  tyc: boolean;
  verificaPasaporte: boolean;
  qr: string;
  sexo: string;
  prefijoResidencia: string;
  institucion: ICatalogo;
  programa: ICatalogo;
  nacionalidad: ICatalogo;
  tituloUniversitario: string;
  experienciaPrompting: string;
  organizacion: string;
}


export interface IVerificaInscripcionDTO {
  dinamycDataAggrementSlotLarge: InscriptionVerification;
}
