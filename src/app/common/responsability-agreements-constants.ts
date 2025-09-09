import {ProgramsKey} from "./const";

const responsibilityAgreementWomenLeadership: string = `<div>
  <p>Yo, {{FULL_NAME}}, con número de identificación {{IDENTIFICATION}}, declaro que:</p>
  <ol>
    <li>Me comprometo a registrar información legal, legítima, válida, veraz y legible en la plataforma informática de educación continua <a href="https://{{CURRENT_PATH}}.senescyt.gob.ec"  target="_blank" rel="noopener noreferrer">https://{{CURRENT_PATH}}.senescyt.gob.ec</a></li>
    <li>Asumo la responsabilidad total de la vigencia, veracidad y coherencia de la información proporcionada.</li>
    <li>Será de mi responsabilidad el buen uso, manejo y debida custodia de mi usuario y contraseña.</li>
    <li>
      Conozco que el programa de Educación Continua “Emprender con Propósito, Liderazgo y Autonomía para una nueva vida” es un mecanismo para el fortalecimiento de capacidades y potenciales para mujeres ecuatorianas y que para acceder debo cumplir con los siguientes requisitos:
      <ul>
        <li>Tener más de 18 años.</li>
        <li>Ser mujer.</li>
        <li>Estar habilitada para trámite público.</li>
      </ul>
    </li>
    <li>Conocer y aceptar el acuerdo de responsabilidad expuesto y comprometerme a respetar las normas y procedimientos establecidos.</li>
  </ol>
</div>`

const signUpAgreementBIN: string = `<div>
  <p>Yo, {{FULL_NAME}}, con número de identificación {{IDENTIFICATION}}, declaro que:</p>
  <ol>
    <li>Me comprometo a registrar información legal, legítima, válida, veraz y legible en la plataforma informática de educación continua <a href="https://www.{{CURRENT_PATH}}.senescyt.gob.ec"  target="_blank" rel="noopener noreferrer">https://www.{{CURRENT_PATH}}.senescyt.gob.ec</a></li>
    <li>Asumo la responsabilidad total de la información proporcionada en la plataforma informática de educación continua con mi usuario y contraseña.</li>
    <li>Será de mi responsabilidad el buen uso, manejo y debida custodia de mi usuario y contraseña en la plataforma informática de educación continua <a href="https://www.{{CURRENT_PATH}}.senescyt.gob.ec" target="_blank" rel="noopener noreferrer">https://www.{{CURRENT_PATH}}.senescyt.gob.ec</a></li>
    <li>Acepto que la dirección de correo electrónico registrada en la plataforma informática de educación continua <a href="https://www.{{CURRENT_PATH}}.senescyt.gob.ec" target="_blank" rel="noopener noreferrer">https://www.{{CURRENT_PATH}}.senescyt.gob.ec</a> será designada como el domicilio digital para la recepción de comunicaciones y notificaciones futuras en todas las etapas del proceso de otorgamiento y administración de la beca, por tanto, me comprometo a revisar constantemente cualquier notificación que reciba por este medio.</li>
    <li>
      Conozco y acepto lo establecido en las bases del Programa de Beca para <strong>Educación Continua “Because he is nice”</strong> y, que para ser beneficiario del referido programa debo cumplir con los siguientes requisitos al momento de postular:
      <ul>
        <li>Tener más de 18 años.</li>
        <li>Encontrarme en goce de derechos de participación ciudadana en el Ecuador.</li>
        <li>Contar con título de Bachiller registrado en el Ministerio de Educación.</li>
      </ul>
    </li>
    <li>
      Cumplir al momento de postulación, con las siguientes características:
      <ul>
        <li>No ser becario o beneficiario de ayudas económicas de programas para educación continua financiados por esta Secretaría de Estado.</li>
        <li>No ser becario o beneficiario de ayuda económica incumplido.</li>
        <li>No ser beneficiario incumplido de crédito educativo.</li>
      </ul>
    </li>
    <li>Conocer y aceptar el acuerdo de responsabilidad expuesto y comprometerme a respetar las normas y procedimientos establecidos.</li>
  </ol>
</div>`


const signUpAgreementIA: string = `<div>
  <p>Yo, {{FULL_NAME}}, con número de identificación {{IDENTIFICATION}}, declaro que:</p>
  <ol>
    <li>Me comprometo a registrar información legal, legítima, válida, veraz y legible en la plataforma informática de educación continua <a href="https://www.{{CURRENT_PATH}}.senescyt.gob.ec"  target="_blank" rel="noopener noreferrer">https://www.{{CURRENT_PATH}}.senescyt.gob.ec</a></li>
    <li>Asumo la responsabilidad total de la información proporcionada en la plataforma informática de educación continua con mi usuario y contraseña.</li>
    <li>Será de mi responsabilidad el buen uso, manejo y debida custodia de mi usuario y contraseña en la plataforma informática de educación continua <a href="https://www.{{CURRENT_PATH}}.senescyt.gob.ec" target="_blank" rel="noopener noreferrer">https://www.{{CURRENT_PATH}}.senescyt.gob.ec</a></li>
    <li>Acepto que la dirección de correo electrónico registrada en la plataforma informática de educación continua <a href="https://www.{{CURRENT_PATH}}.senescyt.gob.ec" target="_blank" rel="noopener noreferrer">https://www.{{CURRENT_PATH}}.senescyt.gob.ec</a> será designada como el domicilio digital para la recepción de comunicaciones y notificaciones futuras en todas las etapas del proceso de otorgamiento y administración de la beca, por tanto, me comprometo a revisar constantemente cualquier notificación que reciba por este medio.</li>
    <li>
      Conozco y acepto lo establecido en las bases del Programa de Beca para Educación Continua <strong>“10 mil Becas Inteligencia Artificial. El nuevo lenguaje de la innovación”</strong> y, es un mecanismo para el fortalecimiento de capacidades y potenciales para la juventud ecuatoriana y que para acceder debo cumplir con los siguientes requisitos:
      <ul>
         <li>Ser ecuatoriano. </li>
         <li>Tener entre 18 a 29 años 11 meses</li>
         <li>Poseer un titulo de bachiller</li>
         <li>Estar habilitado para trámite público</li>
      </ul>
    </li>
    <li>Conocer y aceptar el acuerdo de responsabilidad expuesto y comprometerme a respetar las normas y procedimientos establecidos.</li>
  </ol>
</div>`

export const labelResponsibilityAgreementCheckbox = 'He leído y acepto el acuerdo de responsabilidad.';
export const titleResponsibilityAgreement = 'ACUERDO DE RESPONSABILIDAD';


export const responsibilityAgreement = {
  [ProgramsKey.WOMEN_LEADERSHIP]: responsibilityAgreementWomenLeadership,
  [ProgramsKey.BECAUSE_HE_IS_NICE]: signUpAgreementBIN,
  [ProgramsKey.EAU_IA]: signUpAgreementIA,
}
