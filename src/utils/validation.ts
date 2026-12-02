export interface ContactFormValues {
  fullName: string;
  email: string;
  mobile: string;
  loanCategory: string;
  loanAmount: string;
  message: string;
  consent: boolean;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digitsOnly = values.mobile.replace(/\D/g, '');
  if (!/^[6-9]\d{9}$/.test(digitsOnly)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
  }

  if (!values.loanCategory) {
    errors.loanCategory = 'Please choose a loan category.';
  }

  const amountNum = Number(values.loanAmount.replace(/[^0-9.]/g, ''));
  if (!values.loanAmount.trim() || Number.isNaN(amountNum) || amountNum < 10000) {
    errors.loanAmount = 'Enter an indicative amount of at least ₹10,000.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief note (at least 10 characters).';
  }

  if (!values.consent) {
    errors.consent = 'Please acknowledge that this is a frontend showcase demonstration.';
  }

  return errors;
}
