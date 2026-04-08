export type UserCredentials = {
  username: string;
  password: string;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  // Add other user-related fields as needed
};

export type AuthState = {
  isAuthenticated: boolean;
  tokens: AuthTokens | null;
};

export type UserState = {
  profile: UserProfile | null;
};