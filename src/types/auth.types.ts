export interface LoginRequest {
  email: string;
  password: string;
}

export interface UserData {
  name: string;
  email: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  user?: UserData;
}

export interface JWTPayload {
  email: string;
  name: string;
  iat?: number;
  exp?: number;
}