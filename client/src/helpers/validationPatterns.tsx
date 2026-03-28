type InputRules = {
  required?: string;
  pattern?: {
    value: RegExp;
    message: string;
  };
  minLength?: {
    value: number;
    message: string;
  };
};

export const nameInputRules: InputRules = {
  required: "Name is required",
  pattern: {
    value: /^[A-Za-z]+$/,
    message: "Only letters are allowed",
  },
};

export const emailInputRules: InputRules = {
  required: "Email is required",
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Email is not valid",
  },
};

export const phoneInputRules: InputRules = {
  required: "Pnone number is required",
  pattern: {
    value: /^\+\d{2}\d{3}\d{3}\d{4}$/,
    message: "Invalid phone number",
  },
};

export const addressInputRules: InputRules = {
  required: "Address is required",
};
