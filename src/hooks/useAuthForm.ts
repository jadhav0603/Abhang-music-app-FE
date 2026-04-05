import { useState } from 'react';

type AuthFormMode = 'login' | 'register';
type AuthFormField = 'name' | 'email' | 'password' | 'confirmPassword';

type AuthFormValues = Record<AuthFormField, string>;
type AuthFormErrors = Partial<Record<AuthFormField, string>>;
type AuthFormTouched = Record<AuthFormField, boolean>;

type UseAuthFormOptions = {
  mode: AuthFormMode;
  initialValues?: Partial<AuthFormValues>;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEFAULT_VALUES: AuthFormValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const createTouchedState = (value = false): AuthFormTouched => ({
  name: value,
  email: value,
  password: value,
  confirmPassword: value,
});

const getReadableError = (error: unknown, fallback: string) => {
  const rawMessage =
    typeof error === 'string'
      ? error
      : error instanceof Error
        ? error.message
        : fallback;

  const message = rawMessage.trim();
  const normalizedMessage = message.toLowerCase();

  if (
    normalizedMessage.includes('badly formatted') ||
    normalizedMessage.includes('invalid-email')
  ) {
    return 'Enter a valid email address.';
  }

  if (
    normalizedMessage.includes('invalid credential') ||
    normalizedMessage.includes('invalid login credentials') ||
    normalizedMessage.includes('wrong-password') ||
    normalizedMessage.includes('user-not-found')
  ) {
    return 'Incorrect email or password.';
  }

  if (
    normalizedMessage.includes('email address is already in use') ||
    normalizedMessage.includes('email-already-in-use')
  ) {
    return 'An account with this email already exists.';
  }

  if (
    normalizedMessage.includes('password should be at least 6 characters') ||
    normalizedMessage.includes('weak-password')
  ) {
    return 'Password must be at least 6 characters.';
  }

  if (
    normalizedMessage.includes('network request failed') ||
    normalizedMessage.includes('failed to fetch')
  ) {
    return 'Could not reach the server. Please try again.';
  }

  return message || fallback;
};

const getValidationErrors = (
  mode: AuthFormMode,
  values: AuthFormValues,
): AuthFormErrors => {
  const errors: AuthFormErrors = {};

  if (mode === 'register' && !values.name.trim()) {
    errors.name = 'Full name is required.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  if (mode === 'register') {
    if (!values.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password.';
    } else if (values.confirmPassword !== values.password) {
      errors.confirmPassword = 'Passwords do not match.';
    }
  }

  return errors;
};

const normalizeValues = (values: AuthFormValues): AuthFormValues => ({
  name: values.name.trim(),
  email: values.email.trim().toLowerCase(),
  password: values.password,
  confirmPassword: values.confirmPassword,
});

export const useAuthForm = ({
  mode,
  initialValues,
}: UseAuthFormOptions) => {
  const [values, setValues] = useState<AuthFormValues>({
    ...DEFAULT_VALUES,
    ...initialValues,
  });
  const [touched, setTouched] = useState<AuthFormTouched>(createTouchedState());
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const normalizedValues = normalizeValues(values);
  const errors = getValidationErrors(mode, normalizedValues);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (field: AuthFormField, value: string) => {
    setValues(previousValues => ({
      ...previousValues,
      [field]: value,
    }));
    setFormError('');
  };

  const handleBlur = (field: AuthFormField) => {
    setTouched(previousTouched => ({
      ...previousTouched,
      [field]: true,
    }));
  };

  const getFieldError = (field: AuthFormField) => {
    if (!touched[field] && !submitAttempted) {
      return '';
    }

    return errors[field] || '';
  };

  const clearFormError = () => {
    setFormError('');
  };

  const setSubmissionError = (error: unknown, fallback: string) => {
    setFormError(getReadableError(error, fallback));
  };

  const submit = async (
    onSubmit: (submittedValues: AuthFormValues) => Promise<void>,
  ) => {
    setSubmitAttempted(true);
    setTouched(createTouchedState(true));

    if (!isValid) {
      return false;
    }

    setIsSubmitting(true);
    setFormError('');

    try {
      await onSubmit(normalizedValues);
      return true;
    } catch (error) {
      setSubmissionError(
        error,
        mode === 'login'
          ? 'Unable to sign in right now.'
          : 'Unable to create your account right now.',
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    values,
    formError,
    isSubmitting,
    isValid,
    isButtonDisabled: !isValid || isSubmitting,
    handleChange,
    handleBlur,
    getFieldError,
    clearFormError,
    setSubmissionError,
    submit,
  };
};
