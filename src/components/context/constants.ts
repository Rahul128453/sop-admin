export interface UserDetails {
  id?: string;
  refreshToken: string;
  authToken: string;
  user_email: string;
}

export interface GenerateTokenResponse {
  access_token: string;
  refresh_token: string;
}

export interface LogOutResponse {
  message: string;
}

export interface AuthContextProps {
  user: UserDetails | null;
  loading: boolean;
  tokenVerify: (tokenVerifyData: string, refreshToken: string) => void;
  logout: () => void;
}
