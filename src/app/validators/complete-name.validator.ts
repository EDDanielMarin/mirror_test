import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export function fullNameValidation(): ValidatorFn {
    return (group: AbstractControl): ValidationErrors | null => {
        const nameInput = group.get('name');
        const lastNameInput = group.get('lastName');
        const name = nameInput?.value || '';
        const lastName = lastNameInput?.value || '';
        const fullName = group.get('fullName')?.value?.trim() || '';
    
        const concatedName = `${lastName} ${name}`;
        const originalName = fullName;
    
        const currentErrorsName = name?.errors || {};
        const currentErrorsLastName = name?.errors || {};
        if (name && lastName && concatedName !== originalName) {
            nameInput?.setErrors({ ...currentErrorsName, fullNameNotMatch: true });
            lastNameInput?.setErrors({ ...currentErrorsLastName, fullNameNotMatch: true });
            return { fullNameNotMatch: true };
        } else {
            if (currentErrorsName.fullNameNotMatch) {
                delete currentErrorsName.fullNameNotMatch;
            }
            if (currentErrorsLastName.fullNameNotMatch) {
                delete currentErrorsLastName.fullNameNotMatch;
            }
            if(nameInput) {
                nameInput.setErrors(Object.keys(currentErrorsName).length ? currentErrorsName : null);
            }
            if(lastNameInput) {
                lastNameInput.setErrors(Object.keys(currentErrorsLastName).length ? currentErrorsLastName : null);
            }
            return null;
        }
    };
  }
  