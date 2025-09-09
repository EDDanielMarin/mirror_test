import { AbstractControl, ValidationErrors } from '@angular/forms';
import { REGEX_FORMAT_PASSWORD, REGEX_LOWERCASE, REGEX_NUMBER, REGEX_SPECIAL_CHAR, REGEX_UPPERCASE } from '../common/const';

export function passwordValidator(control: AbstractControl): ValidationErrors | null {
  const value: string = control.value || '';
  const errors: ValidationErrors = {};
  const regexUpperCase = REGEX_UPPERCASE;
  const regexLowerCase = REGEX_LOWERCASE;
  const regexNumber = REGEX_NUMBER;
  const regexSpecialChar = REGEX_SPECIAL_CHAR;
  const regexPassword = REGEX_FORMAT_PASSWORD;

  if (!regexUpperCase.test(value)) {
    errors.uppercase = true;
  }
  if (!regexLowerCase.test(value)) {
    errors.lowercase = true;
  }
  if (!regexNumber.test(value)) {
    errors.number = true;
  }
  if (!regexSpecialChar.test(value)) {
    errors.specialChar = true;
  }
  if (value.length < 6 || value.length > 12) {
    errors.length = true;
  }
  if(!regexPassword.test(value)) {
    errors.format = true;
  }

  return Object.keys(errors).length ? errors : null;
}