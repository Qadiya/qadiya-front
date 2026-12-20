import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const EGYPT_MOBILE_REGEX = /^(?:\+20|0020|0)?1[0125]\d{8}$/;

const isEmpty = (value: unknown): boolean => value === null || value === undefined || value === '';


export function emailValidator(): ValidatorFn {
  return (c: AbstractControl): ValidationErrors | null =>
    isEmpty(c.value) || EMAIL_REGEX.test(String(c.value).trim()) ? null : { email: true };
}

export function egyptianMobileValidator(): ValidatorFn {
  return (c: AbstractControl): ValidationErrors | null =>
    isEmpty(c.value) || EGYPT_MOBILE_REGEX.test(String(c.value).trim()) ? null : { egyptianMobile: true };
}


export function emailOrMobileValidator(): ValidatorFn {
  return (c: AbstractControl): ValidationErrors | null => {
    if (isEmpty(c.value)) return null;
    const v = String(c.value).trim();
    return EMAIL_REGEX.test(v) || EGYPT_MOBILE_REGEX.test(v) ? null : { emailOrMobile: true };
  };
}

export function strongPasswordValidator(): ValidatorFn {
  return (c: AbstractControl): ValidationErrors | null => {
    if (isEmpty(c.value)) return null;
    const v = String(c.value);
    const checks = {
      minLength: v.length >= 8,
      upper: /[A-Z]/.test(v),
      lower: /[a-z]/.test(v),
      digit: /\d/.test(v),
    };
    return Object.values(checks).every(Boolean) ? null : { weakPassword: checks };
  };
}


export function matchFieldsValidator(field: string, confirmField: string): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const a = group.get(field);
    const b = group.get(confirmField);
    if (!a || !b || isEmpty(b.value)) return null;

    const mismatch = a.value !== b.value;
    const errors = { ...(b.errors ?? {}) };
    if (mismatch) errors['passwordMismatch'] = true;
    else delete errors['passwordMismatch'];
    b.setErrors(Object.keys(errors).length ? errors : null);

    return mismatch ? { passwordMismatch: true } : null;
  };
}
