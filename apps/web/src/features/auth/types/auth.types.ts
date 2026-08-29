export type User = {
  id: string;
  name: string;
  email: string;
};

export type StoredUser = User & {
  password: string;
};

export type AuthContextType = {
  user: User | null;

  loading: boolean;

  login: (
    email: string,
    password: string
  ) => Promise<{
    success: boolean;
    message?: string;
  }>;

  signup: (
    name: string,
    email: string,
    password: string
  ) => Promise<{
    success: boolean;
    message?: string;
  }>;

  logout: () => void;
};