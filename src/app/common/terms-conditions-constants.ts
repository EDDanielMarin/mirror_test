import {ProgramsKey} from "./const";

export const termsAndConditionsWomenLeadership: string = `<div>
  <p>
    Yo, <strong>{{FULL_NAME}}</strong>, con número de identificación <strong>{{IDENTIFICATION}}</strong>, declaro que:
  </p>
  <ol>
    <li>Me comprometo a registrar la información requerida de manera fidedigna y coherente en la plataforma informática <a href="https://www.{{CURRENT_PATH}}.senescyt.gob.ec" target="_blank">www.{{CURRENT_PATH}}.senescyt.gob.ec</a>.</li>
    <li>Asumo la responsabilidad total de la vigencia, veracidad y coherencia de la información proporcionada.</li>
    <li>Será de mi responsabilidad el buen uso, manejo y debida custodia de mi usuario y contraseña.</li>
    <li>Acepto y autorizo el tratamiento de mis datos personales de conformidad a lo previsto en la Ley de Protección de Datos Personales y su reglamento.</li>
    <li>
      Conozco que el Programa de becas para Educación Continua “Emprender con Propósito, Liderazgo y Autonomía para una nueva vida” es un mecanismo para el fortalecimiento de capacidades y potenciales para mujeres ecuatorianas y que para acceder a los diferentes programas debo cumplir con los siguientes requisitos:
      <ul>
        <li>Ser mayor de 18 años.</li>
        <li>Estar habilitada para trámite Público.</li>
        <li>Realizar el registro en el Programa de Educación Continua “Emprender con Propósito, Liderazgo y Autonomía para una nueva vida”.</li>
      </ul>
    </li>
    <li>Conocer y aceptar el acuerdo de responsabilidad expuesto y comprometerme a respetar las normas y procedimientos establecidos.</li>
  </ol>
</div>
`;

export const termsAndConditionsIA: string = `<div>
  <p>
    Yo, <strong>{{FULL_NAME}}</strong>, con número de identificación <strong>{{IDENTIFICATION}}</strong>, declaro que:
  </p>
  <ol>
    <li>Me comprometo a registrar la información requerida de manera fidedigna y coherente en la plataforma informática <a href="https://www.{{CURRENT_PATH}}.senescyt.gob.ec" target="_blank">www.{{CURRENT_PATH}}.senescyt.gob.ec</a>.</li>
    <li>Asumo la responsabilidad total de la vigencia, veracidad y coherencia de la información proporcionada.</li>
    <li>Será de mi responsabilidad el buen uso, manejo y debida custodia de mi usuario y contraseña.</li>
    <li>Acepto y autorizo el tratamiento de mis datos personales de conformidad a lo previsto en la Ley de Protección de Datos Personales y su reglamento.</li>
    <li>
      Conozco que el Programa de becas para Educación Continua “10 mil Becas Inteligencia Artificial. El nuevo lenguaje de la innovación” es un mecanismo para el fortalecimiento de capacidades y potenciales para la juventud ecuatoriana y que para acceder a los diferentes programas debo cumplir con los siguientes requisitos:
      <ul>
        <li>Ser ecuatoriano.</li>
        <li>Tener de 18 a 29 años 11 meses.</li>
        <li>Poseer un título de bachiller</li>
        <li>Estar habilitado para trámite público</li>
        <li>Realizar el registro en el Programa de Educación Continua “10 mil Becas Inteligencia Artificial. El nuevo lenguaje de la innovación”.</li>
      </ul>
    </li>
    <li>Conocer y aceptar el acuerdo de responsabilidad expuesto y comprometerme a respetar las normas y procedimientos establecidos.</li>
  </ol>
</div>
`;

const termsAndConditionsBIN: string = ``
export const termsAndConditionsTitle = 'TÉRMINOS Y CONDICIONES';
export const termsAndConditionsLabel = 'He leído y acepto los términos y condiciones.';

export const termsAndConditions = {
  [ProgramsKey.WOMEN_LEADERSHIP]: termsAndConditionsWomenLeadership,
  [ProgramsKey.BECAUSE_HE_IS_NICE]: termsAndConditionsBIN,
  [ProgramsKey.EAU_IA]: termsAndConditionsIA,
}
