export type LoginPayload = {
  email: string;
  password: string;
};

export type LoginResponse = {
  token: string;
};

export type ApiError = {
  message: string;
  errors?: Record<string, string[]>;
};
