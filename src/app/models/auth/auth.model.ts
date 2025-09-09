export class AuthModel {
  authToken: string;
  refreshToken: string;
  expiresIn: Date;
  userData: ILoginDTO;

  setAuth(auth: AuthModel) {
    this.authToken = auth.authToken;
    this.refreshToken = auth.refreshToken;
    this.expiresIn = auth.expiresIn;
    this.userData = auth.userData
  }
}

export interface ILoginRequestDTO {
  identificacion: string;
  password: string;
  ip: string;
  navegador: string;
}

export interface ILoginDTO {
  identificacion?: string;
  perfiles: IPerfilDTO[];
  usuarioDTO: IUsuarioDTO;
  iesDTO: IIESDTO;
  esEscolarDTO: IesEscolar;
  ip: string;
  navegador: string;
  aceptacion: string;
  nombrePeriodo: string;
  bloqueo: string;
  encuesta: number;
  fechaMinima: Date;
  grupo: number;
  mensaje: string;
  pinDTO: IPinDTO;
  constantesDTO: IConstantesDTO;
  parroquia: IParroquia;
  fechaFinProceso: string;
}

export interface IOpcionDTO {
  indice: number;
  nombre: string;
  idPadre: number;
  orden: number;
  id: number;
  url: string;
  state: boolean;
  numOpcionesActivas: number;
}

export interface IUsuarioDTO {
  identificacion: string;
  email: string;
  apellidos: string;
  name: string;
  fechaNacimiento: string;
  genero: string;
  estadoCivil: string;
  telefono: string;
  celular: string;
  token: string;
  session: number;
  password: string;
  nombreSegmento: string;
  id: number;
  idInscripcionIES: number;
  mensaje: string;
  postulacionMensaje: boolean;
  estadoCalificacion: number;
  cupoActivo: boolean;
  params: IConstantesDTO | null;
  tipoDocumento: string;
  rutaCambioClave: string;
  verificaPasaporte: boolean;
  estadoCambioDocumento: number;
  mensajeCambioIdent: string;//Mensaje cuando no cumple con controles para cuando realiza cambio de identificacion
  cambioDocTyC: boolean;
  accionesAfirmativasTyC: boolean;
  condicionadoBachiller: boolean;
}

export interface IConstantesDTO {
  primerParam: string;
  segundoParam: string;
  tercerParam: string;
  cuartoParam: string;
  quintoParam: string;
  segmentoAsigna: string;
}

export interface IIESDTO {
  id: number;
  nombre: string;
  financiamiento: string;
  tipoIes: string;
  categoria: string;
  porcentaje: number;
  tieneEvaluacion: number;
  mensajeBeca: string;
  mensajeInicioDeClase: string;
  estadoEvaluacion: boolean;
  totalCarreras: number;
  totalCarrerasDisponibles: number;
  estadoConvocatoria: boolean;
  tipoProceso : number;
	sitioWebAdmision: string;
	nombreLogo: string;
}

export interface IesEscolar {
  escolarizado: boolean;
  noEscolarizado: boolean;
  titulosHomologado: ITituloHomologado;
}

export interface ITituloHomologado {
  identificacion: string;
  numeroResolucion: string;
}

export interface IPinDTO {
  pin: string;
  confirmaPin: string;
  solicitaPin: boolean;
}

export interface IParroquia {
  canEstado: string;
  canId: string;
  canNombre: string;
  proId: string;
  proNombre: string;
  prqEstado: number;
  prqId: string;
  prqNombre: string;
  prqTipo: string;
}

export interface IUsuarioXIESDTO {
  usuarioID: string;
  cedula: string;
  clave: string;
  email: string;
  ies: string;
  nombres: string;
  apellidos: string;
  pin: string;
  tipoDocumento: ITipoDocumentoDTO | null;
  confirmacionPin: string;
  transemail: string;
  pais: number;
  fechaNacimiento: Date | null;
  bloqueaNombres: boolean;
  estadoCivil: string;
  nacionalidad: string;
  sexo: string;
  genero:string;
  estadoWS: string;
  nombreCompleto: string;
}

export interface ITipoDocumentoDTO {
  id: string;
  nombre: string;
}

export interface ICambioClaveDTO {
  usuarioXIESDTO: IUsuarioXIESDTO | null;
  claveNueva: string;
  confirmacionClaveNueva: string;
  urlCambioClave: string;
  identificacionEncriptada: boolean;
  identificacion: string;
}

export interface IPerfilDTO {
  id: number;
  nombre: string;
  opciones: IOpcionDTO[];
}

export interface Ies {
  id: number;
  name: string;
}

export interface User {
  identification: string;
  name: string;
  lastName: string;
  session: number;
  email: string;
  ip: string;
  browser: string;
  period: string;
  periodName: string;
  id: number;
}

export interface Options {
  id: number;
  name: string;
  parentId: number;
  order: number;
  url: string;
}

export interface Profile {
  id: number;
  name: string;
  options: Options[];
}

export interface ShowPassword {
  password: boolean;
  newPassword: boolean;
}

export interface CheckUser {
  identification: string;
  identificationType: string;
}

export interface AccountUser {
  user: IUsuarioXIESDTO;
	blockedByAge: boolean;
	blockedByCne: boolean;
	blockedByMineduc: boolean;
	blockedByIntern: boolean;
	blockedByBeneficiary: boolean;
  blockedByGender: boolean;
  blockedByNationality: boolean;
  blockedByAgeRange: boolean;
}

export interface Program {
  id: number;
  name: string;
  path: string;
  key: string;
}
