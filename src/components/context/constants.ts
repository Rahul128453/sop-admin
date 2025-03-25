import type { Dispatch, SetStateAction } from "react";

export interface UserDetails {
  id?: string;
  refreshToken: string;
  authToken: string;
  user_email: string;
  first_name?: string;
  last_name?: string;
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
  logout: () => void;
  setUser: Dispatch<SetStateAction<UserDetails | null>>;
}
