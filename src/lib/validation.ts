import { ValidationErrors } from '@/types/settings';

/**
 * Validates if a name is non-empty after trimming whitespace
 */
export function validateName(name: string): string | undefined {
  const trimmedName = name.trim();
  if (trimmedName.length === 0) {
    return 'Name is required';
  }
  return undefined;
}

/**
 * Validates if an email has a valid format
 */
export function validateEmail(email: string): string | undefined {
  const trimmedEmail = email.trim();

  if (trimmedEmail.length === 0) {
    return 'Email is required';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    return 'Please enter a valid email address';
  }

  return undefined;
}

/**
 * Validates all form fields and returns validation errors
 */
export function validateForm(name: string, email: string): ValidationErrors {
  const errors: ValidationErrors = {};

  const nameError = validateName(name);
  if (nameError) {
    errors.name = nameError;
  }

  const emailError = validateEmail(email);
  if (emailError) {
    errors.email = emailError;
  }

  return errors;
}

/**
 * Checks if the form has any validation errors
 */
export function hasErrors(errors: ValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}
