/* Form configuration */
export const FORM_VALIDATION_RULES = {
  userName: {
    required: true,
    minLength: 3,
    maxLength: 50
  },
  email: {
    required: true,
    pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/
  },
  password: {
    required: true,
    minLength: 8,
    maxLength: 256,
    pattern: /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}/
  }
};

export const FORM_ERROR_MESSAGES = {
  required: 'This field is required.',
  minLength: 'This field must be at least {minLength} characters long.',
  maxLength: 'This field cannot exceed {maxLength} characters.',
  pattern: 'This field does not match the required pattern.'
};