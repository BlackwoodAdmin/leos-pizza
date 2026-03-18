import { createContext, useContext, useState, ReactNode } from 'react';

interface AuthContextType {
  token: string | null;
  username: string | null;
  login: (token: string, username: string) => void;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('leo-admin-token'));
  const [username, setUsername] = useState<string | null>(() => localStorage.getItem('leo-admin-user'));

  const login = (t: string, u: string) => {
    setToken(t);
    setUsername(u);
    localStorage.setItem('leo-admin-token', t);
    localStorage.setItem('leo-admin-user', u);
  };

  const logout = () => {
    setToken(null);
    setUsername(null);
    localStorage.removeItem('leo-admin-token');
    localStorage.removeItem('leo-admin-user');
  };

  return (
    <AuthContext.Provider value={{ token, username, login, logout, isAdmin: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}
