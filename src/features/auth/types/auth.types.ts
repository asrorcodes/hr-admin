export interface LoginDto {
  username: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  expires_in: string;
  refresh_token: string;
  refresh_expires_in: string;
}
