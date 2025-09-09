import {environment} from "src/environments/environment";
import {Program} from "../models/auth/auth.model";

export const IES_CODE = 'IESGRL';
export const SERVER_ERROR = 'Servicio no disponible en este momento, por favor intenta más tarde';
export const NOT_ALLOWED = 'Acceso no permitido, por favor inicia sesión nuevamente';
export const NOT_LOADING = 'Su petición está siendo procesada';
export const TOKEN = 'token';
export const MENU = 'menu';
export const PROFILE = 'profile';
export const PUBLIC_IP = 'public-ip'
export const BROWSER = 'browser'
export const SELECTED_PROFILE = 'selectedProfile';
export const SESSION_EXPIRATION = 'sessionExpiration';
export const CHANGE_PASSWORD_URL = 'https://forms.gle/njcZKSmCSELpoJag8';
export const MINUTES_IN_MILISECONDS = 60 * 1000;
export const NOT_AUTHORIZATED = 401;
export const FORBIDDEN = 403;
export const CUSTOM_ERROR = 500;
export const SERVER_ERROR_CODE = 504;
export const tokenLocalStorageKey = `${environment.appVersion}-${TOKEN}`;
export const applicationLocalStorageKey = `${environment.appVersion}-application`;
export const menuLocalStorageKey = `${environment.appVersion}-${MENU}`;
export const userLocalStorageKey = `${environment.appVersion}-${environment.USERDATA_KEY}`;
export const profileLocalStorageKey = `${environment.appVersion}-${PROFILE}`;
export const selectedProfileLocalStorageKey = `${environment.appVersion}-${SELECTED_PROFILE}`;
export const sessionExpirationProfileLocalStorageKey = `${environment.appVersion}-${SESSION_EXPIRATION}`;
export const publicIpLocalStorageKey = `${environment.appVersion}-${PUBLIC_IP}`;
export const browserLocalStorageKey = `${environment.appVersion}-${BROWSER}`;
export const REGEX_IDENTIFICATION = /^[0-9a-z]{1,10}$/i;
export const REGEX_PASSWORD = /^[a-zA-Z0-9!@#$%]{1,12}$/i;
export const REGEX_UPPERCASE = /[A-Z]/;
export const REGEX_LOWERCASE = /[a-z]/;
export const REGEX_NUMBER = /[0-9]/;
export const REGEX_SPECIAL_CHAR = /[!@#$%]/;
export const REGEX_FORMAT_PASSWORD_LOGIN = /^[a-zA-Z0-9!@#$%]{6,12}$/i;
export const REGEX_FORMAT_PASSWORD = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%])[A-Za-z\d!@#$%]+$/;
export const REGEX_FORMAT_EMAIL = /^[a-zA-Z0-9](\.?[_.\-]*[a-zA-Z0-9]+)*@\w+([\.\-]\w+)*(\.[a-zA-Z]{2,})$/;
export const REGEX_URL = "^[A-F0-9]*$";
export const CI = 'cedula';
export const PASSPORT = 'pasaporte';
export const STUDENT = 'Usuario';
export const ZONE = 'Zonal';
export const MENU_VALUES: { [key: string]: string } = {
  'ZONALES_BECAS': ZONE,
  'PERSONAS_BECAS': STUDENT,
  [ZONE]: 'ZONALES_BECAS',
  [STUDENT]: 'PERSONAS_BECAS',
}
export const DEFAULT_ERROR = 'Error al momento de realizar la petición';
export const MARITAL_STATUS: { [key: string]: string } = {
  'S': 'SOLTERO',
  'V': 'VIUDO',
  'U': 'UNION DE HECHOS',
  'D': 'DIVORCIADO',
  'C': 'CASADO',
}
export const ROUTES: { [key: string]: { [key: string]: { path: string, profile: string[] } } } = {
  auth: {
    login: {
      path: '/auth/login',
      profile: [],
    },
    recover: {
      path: '/auth/forgot-password',
      profile: [],
    },
    newPassword: {
      path: '/auth/new-password',
      profile: [],
    },
    registration: {
      path: '/auth/registration',
      profile: [],
    }
  },
  register: {
    form: {
      path: '/register/form',
      profile: [STUDENT],
    },
    printForm: {
      path: '/register/form/print',
      profile: [STUDENT],
    },
    verification: {
      path: '/verification',
      profile: [STUDENT],
    }
  },
  zone: {
    printForm: {
      path: '/zone/print/contract',
      profile: [ZONE],
    }
  }
}
export const CONSTANTS = {
  auth: {
    username: {
      label: 'Documento de identificación',
      isRequired: 'Documento de identificación es mandatorio',
      minLength: 'Documento de identificación debe tener 10 caracteres',
      maxLength: 'Documento de identificación debe tener 10 caracteres',
      pattern: 'Documento de identificación solo puede tener números',
    },
    password: {
      label: 'Contraseña',
      isRequired: 'La contraseña es mandatoria',
      minLength: 'La contraseña debe tener al menos 6 caracteres',
      maxLength: 'La contraseña debe tener máximo 12 caracteres',
      length: 'La contraseña debe tener entre 6 y 12 caracteres',
      uppercase: 'Al menos una mayúscula (A-Z)',
      lowercase: 'Al menos una minúscula (a-z)',
      number: 'Al menos un número (0-9)',
      specialChar: 'Al menos un carácter especial debe ser (! @ # $ %)',
      format: 'Formato de contraseña inválido',
      pattern: 'La contraseña debe tener caracteres alfanuméricos y al menos un caracter entre (! @ # $ %)',
    },
    confirmPassword: {
      label: 'Confirmar contraseña',
      isRequired: 'Confirmar contraseña es mandatoria',
      minLength: 'Confirmar contraseña debe tener al menos 6 caracteres',
      maxLength: 'Confirmar contraseña debe tener máximo 12 caracteres',
      passwordMismatch: 'Confirmar contraseña no es igual a la contraseña ingresada.',
    },
    documentType: {
      label: 'Tipo de documento',
      isRequired: 'Tipo de documento es requerido',
    },
    messages: {
      info: 'Ingresa tu usuario y contraseña para ingresar al sistema',
      credentialsError: 'Las credenciales ingresadas son incorrectas',
      forgotPassword: '¿Olvidaste tu contraseña?',
      forgotPasswordInfo: 'Ingresa tu identificación para restablecer tu contraseña.',
      identificationNotFound: 'No registras una cuenta en el Sistema Nacional de Nivelación y Admisión; por lo tanto, no podrás participar en este proceso.',
      emailSent: 'Correo enviado. Por favor, revisa tu correo',
      info1: 'La notificación llegará al siguiente correo electrónico: ',
      info2: 'Si no es válido puedes solicitar el cambio en el siguiente enlace:',
      info3: 'Recuerda ingresar una sola solicitud de actualización de correo.',
      waiting: 'Por favor, espera...',
      newPassword: 'Nueva contraseña',
      newPasswordInfo: 'Ingresa tu nueva contraseña',
      newPasswordError: 'Ha ocurrido un error al intentar cambiar la contraseña',
      newPasswordErrorLink: 'El enlace para cambiar la contraseña no es válido',
      newPasswordSuccess: 'Su contraseña fue cambiada con éxito',
      copyright: '© Copyright Educación Continua - SENESCYT',
      invalidIdentification: 'Debes ingresar correctamente tu cédula para continuar.',
      invalidPassport: 'El pasaporte ingresado no es válido',
      notMemberYet: '¿No has creado cuenta aún?',
    },
    buttons: {
      login: 'Iniciando sesión...',
      loginButton: 'Ingresar',
      search: 'Buscar',
      send: 'Enviar',
      return: 'Volver',
      changePassword: 'Cambiar contraseña',
      changingPassword: 'Cambiando contraseña...',
      cancel: 'Cancelar',
      signUp: 'Crear cuenta',
    }
  },
  registration: {
    identificationType: {
      label: 'Tipo de identificación',
      default: 'Seleccione tipo de documento',
      required: 'El tipo de identificación es requerido'
    },
    identification: {
      label: 'Identificación',
      required: 'La identificación es requerida',
      invalidIdentification: 'La cédula ingresada no es válida',
      invalidDocument: 'La identificación ingresada no es válida',
      minlength: 'La identificación debe tener 10 caracteres',
      maxlength: 'La identificación debe tener 10 caracteres'
    },
    lastName: {
      label: 'Apellidos',
      required: 'Los apellidos son requeridos',
      maxlength: 'Máximo puede tener 100 caracteres',
      fullNameNotMatch: 'Nombres y apellidos no coinciden con el valor enviado por el servicio web del Registro Civil'
    },
    name: {
      label: 'Nombres',
      required: 'Los nombres son requeridos',
      maxlength: 'Máximo puede tener 100 caracteres',
      fullNameNotMatch: 'Nombres y apellidos no coinciden con el valor enviado por el servicio web del Registro Civil'
    },
    maritalStatus: {
      label: 'Estado civil',
      default: 'Seleccione estado civil',
      required: 'El estado civil es requerido'
    },
    emailAddress: {
      label: 'Correo electrónico',
      required: 'El correo electrónico es requerido',
      maxlength: 'El correo electrónico permite máximo 100 caracteres',
      pattern: 'El correo electrónico ingresado no es válido',
      duplicatedEmail: 'El correo electrónico ingresado está siendo usado por otro usuario, por favor ingrese otro'
    },
    confirmEmailAddress: {
      label: 'Confirmar correo electrónico',
      required: 'Confirmar correo electrónico es requerido',
      emailAddressMismatch: 'No coincide con el correo electrónico'
    },
    password: {
      label: 'Contraseña',
      required: 'La contraseña es requerida',
      pattern: 'La contraseña debe contener al menos 1 mayúscula, 1 minúscula, 1 número y un carácter especial (! @ # $ %)',
      minlength: 'La contraseña debe tener al menos 6 caracteres',
      maxlength: 'La contraseña debe tener máximo 12 caracteres'
    },
    confirmPassword: {
      label: 'Confirmar contraseña',
      required: 'Confirmar contraseña es requerido',
      passwordMismatch: 'Las contraseñas no coinciden'
    },
    pin: {
      label: 'Confirmación de PIN',
      required: 'El PIN es requerido',
      invalidPin: 'Ingresa un PIN válido, el mismo que fue enviado al correo electrónico registrado'
    },
    messages: {
      haveAccount: '¿Ya tienes cuenta?',
      logIn: 'Iniciar sesión',
      creatingAccount: 'Guardando...',
      verifyingAccount: 'Verificando...',
      title: 'Creación de cuenta',
      agreeTerms: 'He leído y acepto el',
      term: 'acuerdo de uso',
      titlePin: 'Inserta el PIN en la siguiente opción: "Confirmación de PIN".',
      messagePin: 'El PIN de seguridad ha sido enviado al correo electrónico registrado'
    },
    buttons: {
      createAccount: 'Crear cuenta',
      verifyAccount: 'Verificar',
      getPin: 'Obtener PIN',
      gettingPin: 'Obteniendo PIN...'
    },
    confirmationMessage: 'Confirmación',
    confirmationDescription: 'La información ingresada no podrá ser modificada.',
    confirm: 'ACEPTAR',
    cancel: 'CANCELAR',
    alertMessage: 'Los datos registrados están incompletos.',
    alertMessageTitle: '¡Atención!'
  },
  home: {
    profile: 'Perfiles',
    messages: {
      selectProfile: 'Seleccione para desplegar menu'
    },
    options: {
      logout: 'Cerrar Sesion'
    }
  },
  register: {
    alertMessage: 'Los datos registrados están incompletos.',
    alertMessageTitle: 'Atencion!',
    back: 'Atras',
    next: 'Guardar y siguiente',
    save: 'Aplicar a Beca',
    title: 'FORMULARIO <br> PROGRAMA DE EDUCACIÓN CONTINUA ',
    generalDataTitle: '1. INFORMACIÓN PERSONAL',
    contactInformationTitle: '2. CONTACTOS',
    ethnicityTitle: '3. AUTOIDENTIFICACIÓN ETNICA',
    programInformationTitle: '4. PROGRAMA',
    confirmationTitle: '5. FINALIZACIÓN',
    passwordSecurityTitle: 'Contraseña y seguridad',
    placeBirthTitle: 'Lugar de nacimiento',
    placeResidenceTitle: 'Lugar de residencia',
    finalTitle: 'Final',
    personalInformation: {
      identificationType: {
        label: 'Tipo de identificacion',
        default: 'Seleccione tipo de documento',
        required: 'Tipo de identificacion es requerido',
      },
      identification: {
        label: 'Identificacion',
        required: 'Identificacion es requerido',
        invalidIdentification: 'La cedula ingresada no es valida',
        invalidDocument: 'La identificacion ingresada no es valida',
        minlength: 'La identificacion debe tener 10 caracteres',
        maxlength: 'La identificacion debe tener 10 caracteres',
      },
      lastName: {
        label: 'Apellidos',
        required: 'Apellidos es requerido',
        maxlength: 'Maximo puede tener 100 caracteres',
      },
      name: {
        label: 'Nombres',
        required: 'Nombres es requerido',
        maxlength: 'Maximo puede tener 100 caracteres',
      },
      fullName: {
        label: 'Nombre completo',
        required: 'Nombre completo es requerido',
        maxlength: 'Maximo puede tener 200 caracteres',
      },
      birthday: {
        label: 'Fecha de nacimiento',
        required: 'Fecha de nacimiento es requerido',
        invalidDate: 'Fecha de nacimiento no puede ser mayor al dia actual',
      },
      gender: {
        label: 'Sexo',
        default: 'Seleccione el Sexo',
        required: 'Genero es requerido',
      },
      maritalStatus: {
        label: 'Estado Civil',
        default: 'Seleccione Estado Civil',
        required: 'Estado Civil es requerido',
      },
      ethnicity: {
        label: 'Etnia',
        default: 'Seleccione etnia',
        required: 'Etnia es requerido',
      },
      disability: {
        label: 'Discapacidad'
      },
      disabilityType: {
        label: 'Tipo de Discapacidad',
        default: 'Seleccione tipo de discapacidad',
        required: 'Tipo de discapacidad es requerido',
      },
      disabilityPercent: {
        label: 'Porcentaje de Discapacidad',
        required: 'Porcentaje de discapacidad es requerido',
        min: 'El porcentaje de discapacidad no debe ser menor a 0',
        max: 'El porcentaje de discapacidad no debe ser mayor a 100',
        pattern: 'El porcentaje de discapacidad solo puede tener numeros',
      },
      nationality: {
        label: 'Nacionalidad',
        default: 'Seleccione nacionalidad',
        required: 'Nacionalidad es requerido',
      },
      emailAddress: {
        label: 'Correo Electronico',
        required: 'Correo Electronico es requerido',
        maxlength: 'El Correo Electronico permite maximo 100 caracteres',
        pattern: 'El Correo Electronico ingresado no es valido',
      },
      confirmEmailAddress: {
        label: 'Confirmar Correo Electronico',
        required: 'Confirmar Correo Electronico es requerido',
        emailAddressMismatch: 'No coincide con el Correo Electronico',
      },
      secondEmailAddress: {
        label: 'Correo Electronico Alternativo',
        pattern: 'El Correo Electronico ingresado no es valido',
        repeatedEmailAddress: 'El correo electronico secundario no puede ser igual al principal',
      },
      phoneNumber: {
        label: 'Telefono Convencional',
        required: 'Telefono Convencional requerido',
        minlength: 'Telefono Convencional debe tener 7 caracteres minimo',
        maxlength: 'Telefono Convencional debe tener 9 caracteres maximo',
        pattern: 'Telefono Convencional solo puede tener numeros',
      },
      cellPhone: {
        label: 'Celular #1',
        required: 'Celular #1 es requerido',
        minlength: 'Celular #1 debe tener 10 caracteres',
        maxlength: 'Celular #1 debe tener 10 caracteres',
        pattern: 'Celular #1 solo puede tener numeros',
      },
      secondCellPhone: {
        label: 'Celular #2',
        minlength: 'Celular #2 debe tener 10 caracteres',
        maxlength: 'Celular #2 debe tener 10 caracteres',
        pattern: 'Celular #2 solo puede tener numeros',
        cellPhoneMatch: 'Celular #2 no debe ser igual a Celular #1',
      },
      genderIdentity: {
        label: 'Identidad de género',
        default: 'Seleccione identidad de género',
        required: 'Identidad de género es requerido',
      }
    },
    passwordSecurity: {
      password: {
        label: 'Contraseña',
        required: 'Contraseña es requerido',
        pattern: 'La contraseña debe contener al menos 1 mayuscula, 1 minuscula, 1 numero y un caracter especial que puede ser ! @ # $ %',
        minlength: 'La contraseña debe tener al menos 6 caracteres',
        maxlength: 'La contraseña debe tener maximo 12 caracteres',
      },
      confirmPassword: {
        label: 'Confirmar Contraseña',
        required: 'Confirmar Contraseña es requerido',
        passwordMismatch: 'Las contraseñas no coinciden'
      },
      securityQuestionOne: {
        label: 'Pregunta de Seguridad #1',
        default: 'Seleccione Pregunta de Seguridad',
        required: 'Pregunta de Seguridad #1 es requerido',
      },
      securityAnswerOne: {
        label: 'Respuesta #1',
        required: 'Respuesta #1 es requerido',
        maxlength: 'Respuesta #1 debe tener maximo 20 caracteres',
      },
      securityQuestionTwo: {
        label: 'Pregunta de Seguridad #2',
        default: 'Seleccione Pregunta de Seguridad',
        required: 'Pregunta de Seguridad #2 es requerido',
      },
      securityAnswerTwo: {
        label: 'Respuesta #2',
        required: 'Respuesta #2 es requerido',
        maxlength: 'Respuesta #2 debe tener maximo 20 caracteres',
      },
      securityQuestionThree: {
        label: 'Pregunta de Seguridad #3',
        default: 'Seleccione Pregunta de Seguridad',
        required: 'Pregunta de Seguridad #3 es requerido',
      },
      securityAnswerThree: {
        label: 'Respuesta #3',
        required: 'Respuesta #3 es requerido',
        maxlength: 'Respuesta #3 debe tener maximo 20 caracteres',
      },
    },
    placeBirth: {
      country: {
        label: 'Pais',
        default: 'Seleccione pais',
        required: 'Pais es requerido',
      },
      province: {
        label: 'Estado / Provincia',
        default: 'Seleccione Estado / Provincia',
        required: 'Estado / Provincia es requerido',
      },
      city: {
        label: 'Canton / Ciudad',
        default: 'Seleccione Canton / Ciudad',
        required: 'Canton / Ciudad es requerido',
      },
      parish: {
        label: 'Parroquia',
        default: 'Seleccione parroquia',
        required: 'Parroquia es requerido',
      },
    },
    placeResidence: {
      country: {
        label: 'Pais',
        default: 'Seleccione pais',
        required: 'Pais es requerido',
      },
      province: {
        label: 'Estado / Provincia',
        default: 'Seleccione Estado / Provincia',
        required: 'Estado / Provincia es requerido',
      },
      city: {
        label: 'Canton / Ciudad',
        default: 'Seleccione Canton / Ciudad',
        required: 'Canton / Ciudad es requerido',
      },
      town: {
        label: 'Parroquia',
        default: 'Seleccione parroquia',
        required: 'Parroquia es requerido',
      },
      zone: {
        label: 'Zona',
        default: 'Seleccione zona',
        required: 'Zona es requerido',
      },
      neighborhood: {
        label: 'Barrio o Sector',
        required: 'Barrio o Sector es requerido',
        maxlength: 'Barrio o Sector debe tener maximo 50 caracteres',
        pattern: 'Barrio o Sector solo puede tener letras, numeros y caracteres especiales como (.) (-) (,) (/)',
      },
      mainStreet: {
        label: 'Calle Principal',
        required: 'Calle Principal es requerido',
        maxlength: 'Calle Principal debe tener maximo 50 caracteres',
        pattern: 'Calle Principal solo puede tener letras, numeros y caracteres especiales como (.) (-) (,) (/)',
      },
      secondaryStreet: {
        label: 'Calle Secundaria',
        required: 'Calle Secundaria es requerido',
        maxlength: 'Calle Secundaria debe tener maximo 50 caracteres',
        pattern: 'Calle Secundaria solo puede tener letras, numeros y caracteres especiales como (.) (-) (,) (/)',
      },
      number: {
        label: 'Numero',
        required: 'Numero es requerido',
        maxlength: 'Numero debe tener maximo 20 caracteres'
      },
      geographicReference: {
        label: 'Referencia Geografica',
        required: 'Referencia Geografica es requerido',
        maxlength: 'Referencia Geografica debe tener maximo 200 caracteres',
        pattern: 'Referencia Geografica solo puede tener letras, numeros y caracteres especiales como (.) (-) (,) (/)',
      },
      postalCode: {
        label: 'Codigo postal',
        required: 'Codigo postal es requerido',
        maxlength: 'Codigo postal debe tener maximo 20 caracteres'
      },
      email: {
        label: 'Correo Electronico',
        required: 'Correo Electronico es requerido',
        maxlength: 'El Correo Electronico permite maximo 50 caracteres',
        pattern: 'El Correo Electronico ingresado no es valido',
      },
      homePhone: {
        label: 'Telefono Convencional',
        required: 'Telefono Convencional requerido',
        minlength: 'Telefono Convencional debe tener 9 caracteres',
        maxlength: 'Telefono Convencional debe tener 9 caracteres',
        pattern: 'Telefono Convencional solo puede tener numeros',
        noConsecutiveSameNumbers: 'No se debe ingresar números iguales',
      },
      cellPhone: {
        label: 'Celular',
        required: 'Celular es requerido',
        minlength: 'Celular debe tener 10 caracteres',
        maxlength: 'Celular debe tener 10 caracteres',
        pattern: 'Celular solo puede tener numeros',
        noConsecutiveSameNumbers: 'No se debe ingresar números iguales',
      },
      defaultCountry: 'Ecuador',
      defaultCountryPhoneCode: '(+593)',
      mailHelpText: 'Se está mostrando el correo electrónico que se encuentra registrado',
    },
    programInformation: {
      institution: {
        label: 'Selecciona el programa en el que deseas realizar el registro',
        default: 'Seleccione programa',
        required: 'Programa es requerido',
      },
      zone: {
        label: 'Selecciona la Coordinación Zonal donde realizaras la firma de contrato de beca',
        default: 'Seleccione Coordinación Zonal',
        required: 'Coordinación Zonal es requerido',
      },
      certification: {
        label: 'Coloca el título profesional/académico',
        default: 'Ingresar título profesional si posee',
        required: 'Título profesional/académico es requerida',
      },
      experience: {
        label: 'Experiencia en "Prompting" (dar instrucciones a IA)',
        default: 'Selecciona experiencia',
        required: 'Experiencia es requerida',
      },
      hasOrganization: {
        label: 'Pertenece a alguna organización o universidad',
        default: 'Selecciona si pertenece a alguna organización o universidad',
        required: 'Pertenece a alguna organización o universidad es requerido',
      },
      organization: {
        label: 'Organización o Universidad',
        default: 'Ingresar el nombre de la organización o universidad',
        required: 'Organización es requerida',
      }

    },
    generalDataDescription: 'Por favor completa los datos generales del postulante',
    contactInformationDescription: 'Por favor completa los datos de contacto del postulante',
    programInformationDescription: 'Por favor completa los datos del programa al que deseas postularte',
    confirmationMessage: 'Confirmación',
    confirmationDescription: 'La información guardada no podrá ser modificada.',
    confirm: 'ACEPTAR',
    cancel: 'CANCELAR',
    contactInformation: {

    },
    ethnicSelfId: {
      label: 'Autoidentificación étnica',
      default: '¿Cómo te auto identificas?',
      required: 'Autoidentificación étnica es requerido',
    },
    successMessage: 'Registro Actualizado', successMessageTitle: 'Éxito',
    errorMessage: 'Error al momento de guardar la información',
    errorMessageTitle: 'Error',
    confirmation: {
      title: 'Finalización de registro',
      description: 'Has completado tu registro en el Programa de becas para Educación Continua:',
      print: 'Imprimir comprobante',
      agreements: 'ACUERDO DE RESPONSABILIDAD',
      cooperator: 'Cursarás tus estudios con: ',
      cooperatorRequired: 'Cursarás tus estudios con el  cooperante: ',
      address: 'Los contratos se firmarán desde el 10 de abril en las siguientes direcciones: ',
      finalMessage: 'Su registro en el Programa de Becas para Educación Continua <strong>“Because he is nice”.</strong> ha finalizado con éxito y ha resultado adjudicado con una beca para cursar estudios en ',
      attentionPoint: 'Además en los siguientes puntos de atención:',
      messages: {
        agreeTerms: 'He leído y acepto el acuerdo de uso',
        term: 'Términos y condiciones',
      }
    },
    print: 'IMPRIMIR COMPROBANTE DE BECA',

  },
  verification: {
    title: 'CONSULTA DE BECA',
    print: 'Imprimir contrato',
    newQuery: 'Nueva consulta',

  },
  acceptationPdfName: 'Comprobante_beca_because_he_is_nice.pdf'
}

export const ERROR_MESSAGES: { [key: string]: string } = {
  '14': 'Objeto inválido',
  '120': 'Procesando el envío de correo.',
  '606': 'Tu usuario o contraseña ingresada no es válida.',
  '611': 'La contraseña deberá tener mínimo 6 y máximo 12 caracteres alfanuméricos. Se admiten los caracteres especiales (! @ # $ %). Deberá tener al menos una mayúscula, una minúscula y un número.',
  '841': 'No registras una cuenta en el Sistema Nacional de Nivelación y Admisión; por lo tanto, no puedes participar en el proceso actual.',
  '605': 'Se requiere una identificación válida.',
  '403': 'El sistema, de momento, no se encuentra activo.',
  '602': 'Usuario no registrado en IES.',
  '603': 'Usuario sin perfiles.',
  '21': 'Usuario con varios perfiles.',
  '612': 'Perfil sin opciones.',
  '613': 'Usuario con varios registros en IES.',
  '25': 'IES sin detalle de parámetro.',
  '26': 'IES con varios detalles de parámetro.',
  '27': 'IES con varias becas.',
  '28': 'Usuario no cumple requisito SNNA.',
  '29': 'Detalle de parámetro duplicado en descripción.',
  '24': 'Usuario no existe.',
  '22': 'Enlace incorrecto.',
  '23': 'Bloqueo de plataforma.',
  '33': 'Usuario inactivo.',
  '34': 'Varios registros de usuario.',
  '35': 'Acepta cupo anterior.',
  '607': 'Código IES inválido.',
  '308': 'Tipo de documento inválido.',
  '13': 'Nombre de usuario inválido.',
  '15': 'Postulaciones fuera de rango.',
  '16': 'Código de usuario inválido.',
  '52': 'No está activa la instancia de postulación.',
  '763': 'El servicio web del Registro Civil no se encuentra disponible. Por favor, intente registrar su solicitud más tarde.',
  '319': 'El documento de identificación ingresado, según el servicio web del Registro Civil, se encuentra como "fallecido".',
  '320': 'El documento de identificación ingresado no está registrado o está anulado, de acuerdo con la información proporcionada por el Registro Civil.',
  '321': 'El documento de identificación ingresado, según el servicio web del Registro Civil, se encuentra como "fallecido".',
  '322': 'El Registro Civil no dispone de información sobre el documento de identificación ingresado.',
  '323': 'El documento de identificación ingresado corresponde a una cédula de identidad invalidada por contravención, según el servicio web del Registro Civil.',
  '324': 'El documento de identificación ingresado se encuentra como expirado, según el servicio web del Registro Civil.',
  '325': 'El documento de identificación ingresado corresponde a una cédula de identidad invalidada por contravención, según el servicio web del Registro Civil.',
  '326': 'El documento de identificación ingresado presenta una condición generada de manera automática por el sistema SURI al solicitar un bloqueo del registro de nacimiento, según el servicio web del Registro Civil.',
  '18': 'El PIN ingresado no es válido.',
  '309': 'El usuario ya se encuentra registrado.',
  '118': 'El correo no fue ingresado.',
  '312': 'Este correo electrónico ya está siendo utilizado por otro usuario.',
  '313': 'Perfil no encontrado.',
  '314': 'El número de cédula que ingresaste no está registrado. Para mayor información, comunícate con el Registro Civil.',
  '310': 'El usuario no se ha podido registrar.',
  '672': 'El documento de identificación ingresado ya se encuentra registrado en el programa.',
  '770': 'No registra acuerdos.',
  '771': 'No registra términos.',
  '772': 'No registra verificación WS.',
  '773': 'Nombres no coinciden.',
  '774': 'No envía estado civil.',
  '775': 'Paso erróneo.',
  '776': 'No requiere apoyo.',
  '777': 'Extranjero residencia.',
  '778': 'Email inválido.',
  '779': 'Teléfono 1 inválido.',
  '780': 'Teléfono 2 inválido.',
  '781': 'Celular inválido.',
  '782': 'Residencia vacía.',
  '783': 'Residencia inválida.',
  '784': 'Parroquia inválida.',
  '785': 'Cantón inválido.',
  '786': 'Provincia inválida.',
  '787': 'Calle principal inválida.',
  '788': 'Barrio inválido.',
  '789': 'Número de casa inválido.',
  '790': 'Tiene certificado inválido.',
  '791': 'País consulado inválido.',
  '792': 'Consulado inválido.',
  '793': 'No carga certificado migrante.',
  '794': 'Etnia inválida.',
  '795': 'Pueblo inválido.',
  '796': 'Error al subir archivo.',
  '797': 'Error carnet CONADIS.',
  '798': 'Error tipo de discapacidad.',
  '799': 'Error porcentaje de discapacidad.',
  '810': 'Error otra discapacidad.',
  '811': 'Error requiere apoyo.',
  '812': 'Error ayuda visual.',
  '813': 'Error ayuda señas.',
  '814': 'Error asistencia.',
  '815': 'Error tiene discapacidad.',
  '816': 'Error tipo de discapacidad repetida.',
  '817': 'Error número de resolución.',
  '818': 'Error tiene internet.',
  '819': 'Error tiene PC.',
  '820': 'Error sistema operativo.',
  '821': 'Error tiene cámara.',
  '822': 'Error ubicación examen.',
  '823': 'Error guardar ficha.',
  '824': 'Género no seleccionado.',
  '825': 'Sexo no seleccionado.',
  '826': 'Error adventista.',
  '827': 'Error tipo de documento persona de apoyo.',
  '828': 'Error identificación persona de apoyo.',
  '829': 'Error nombre completo persona de apoyo.',
  '830': 'Error email persona de apoyo.',
  '831': 'Error celular persona de apoyo.',
  '832': 'Error misma identificación del aspirante y persona de apoyo.',
  '833': 'Error mismo correo del aspirante y persona de apoyo.',
  '834': 'Error orientación vocacional.',
  '835': 'Error aspira IES.',
  '836': 'Error nivel máximo.',
  '837': 'Error área de conocimiento.',
  '838': 'Error razón de estudio.',
  '839': 'Error razón otro.',
  '840': 'Calle secundaria inválida.',
  '842': 'Error tipo de documento del representante legal.',
  '843': 'Error identificación del representante legal.',
  '844': 'Error nombre completo del representante legal.',
  '845': 'Error email del representante legal.',
  '846': 'Error celular del representante legal.',
  '847': 'Error misma identificación del aspirante y del representante legal.',
  '848': 'Error mismo correo del aspirante y del representante legal.',
  '849': 'Error nacionalidad del representante legal.',
  '850': 'Error fecha de nacimiento del representante legal.',
  '851': 'Error tipo de institución.',
  '852': 'Error IES.',
  '853': 'Error campo de conocimiento.',
  '854': 'Error edad del representante legal.',
  '856': 'Institución inválida.',
  '857': 'Programa inválido.',
  '859': 'Cuenta inválida.',
  '860': 'Entidad bancaria inválida.',
  '861': 'Tipo de cuenta inválida.',
  '862': 'Número de cuenta inválido.',
  '4': 'Usuario con varias inscripciones SNNA.',
  '307': 'Ingresa un PIN válido, el mismo que fue enviado al correo electrónico registrado.',
  '317': 'El proceso para registro de becas ha finalizado.',
};
export enum ProgramsKey {
  BECAUSE_HE_IS_NICE = 'because-he-is-nice',
  EAU_IA = 'ruta-talentos-ia-10k-eau-ecuador',
  WOMEN_LEADERSHIP = 'mujeres-emprendedoras',
}

export const PROGRAMS: Program[] = [
  {id: 2, name: 'Because he is nice', path: 'educontinua-ingles', key: ProgramsKey.BECAUSE_HE_IS_NICE},
  {id: 3, name: 'Emprender con Propósito, Liderazgo y Autonomía para una nueva vida', path: 'educontinua-mujeres', key: ProgramsKey.WOMEN_LEADERSHIP},
  {id: 4, name: '10 mil Becas Inteligencia Artificial. El nuevo lenguaje de la innovación', path: 'educontinua-ia', key: ProgramsKey.EAU_IA},
  {id: 4, name: '10 mil Becas Inteligencia Artificial. El nuevo lenguaje de la innovación', path: 'localhost', key: ProgramsKey.EAU_IA},
]
