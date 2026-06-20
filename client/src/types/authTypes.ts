export interface User {
  _id: string;
  name: string;
  email: string;
}
export interface LoginPayload {
  email: string;
  password: string;
}
export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}
export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}
export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: ( token: string, user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
}