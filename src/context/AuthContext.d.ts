declare module './AuthContext.jsx' {
  import { ReactNode } from 'react';
  
  interface AuthContextType {
    user: any;
    login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
    logout: () => void;
    hasRole: (roles: string | string[]) => boolean;
    loading: boolean;
  }
  
  export const AuthProvider: ({ children }: { children: ReactNode }) => JSX.Element;
  export const useAuth: () => AuthContextType;
}
