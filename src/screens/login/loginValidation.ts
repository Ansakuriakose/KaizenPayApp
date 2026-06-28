const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function stripPhoneDigits(value: string): string {
  return value.replace(/\D/g, '').slice(0, 10);
}

export function validatePhoneNumber(value: string): string | undefined {
  const digits = stripPhoneDigits(value);

  if (!digits) {
    return 'Phone number is required';
  }

  if (digits.length !== 10) {
    return 'Enter a valid 10-digit phone number';
  }

  const areaCode = digits.charAt(0);
  if (areaCode === '0' || areaCode === '1') {
    return 'Enter a valid US phone number';
  }

  return undefined;
}

export function validateEmail(value: string): string | undefined {
  const trimmed = value.trim();

  if (!trimmed) {
    return 'Email address is required';
  }

  if (!EMAIL_REGEX.test(trimmed)) {
    return 'Enter a valid email address';
  }

  return undefined;
}

export function validateFirstName(value: string): string | undefined {
  const trimmed = value.trim();

  if (!trimmed) {
    return 'First name is required';
  }

  if (trimmed.length < 2) {
    return 'First name must be at least 2 characters';
  }

  if (!/^[a-zA-Z\s'-]+$/.test(trimmed)) {
    return 'Enter a valid first name';
  }

  return undefined;
}

export function validateLastName(value: string): string | undefined {
  const trimmed = value.trim();

  if (!trimmed) {
    return 'Last name is required';
  }

  if (trimmed.length < 2) {
    return 'Last name must be at least 2 characters';
  }

  if (!/^[a-zA-Z\s'-]+$/.test(trimmed)) {
    return 'Enter a valid last name';
  }

  return undefined;
}
