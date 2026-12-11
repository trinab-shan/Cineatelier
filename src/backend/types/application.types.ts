export type PreliminaryApplicationRequest = {
  full_name: string;
  mobile: string;
  whatsapp?: string;
  email: string;
  city: string;
  state: string;
  age: number;
  guardian_name?: string;
  guardian_mobile?: string;
  preferred_discipline: string;
  other_interests?: string;
  preferred_language: string;
  accommodation: string;
  qualification: string;
  experience: string;
  message: string;
  preferred_call_time: string;
  consent: boolean;
  consent_timestamp: string;
  policy_version: string;
};

export type ApplicationSuccessResponse = {
  success: true;
  message: string;
  applicationReference: string;
};

export type ApiValidationError = {
  field: string;
  message: string;
};

export type ApiErrorResponse = {
  success: false;
  message: string;
  errors?: ApiValidationError[];
  requestId?: string;
};
