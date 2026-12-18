import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { authApi, type UserProfile } from '@/lib/api';
import { tokenStore, tryRefreshTokens } from '@/lib/http';
import { hasPermission, type Permission } from '@/lib/rbac';

interface AuthContextValue {
  user: UserProfile | null;
  loading: boolean;
  can: (permission: Permission) => boolean;
  login: (email: string, password: string) => Promise<UserProfile>;
  register: (payload: { fullName: string; email: string; password: string }) => Promise<UserProfile>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  can: () => false,
  login: async () => {
    throw new Error('AuthProvider not mounted');
  },
  register: async () => {
    throw new Error('AuthProvider not mounted');
  },
  logout: async () => {},
  refreshUser: async () => {},
  refreshProfile: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const hydrate = useCallback(async () => {
    try {
      const hasToken = Boolean(tokenStore.getAccessToken());
      if (!hasToken) {
        const refreshed = await tryRefreshTokens();
        if (!refreshed) {
          setUser(null);
          return;
        }
      }
      const profile = await authApi.me();
      setUser(profile);
    } catch {
      tokenStore.clear();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  const login = useCallback(async (email: string, password: string) => {
    const res = await authApi.login(email, password);
    setUser(res.user);
    return res.user;
  }, []);

  const register = useCallback(async (payload: { fullName: string; email: string; password: string }) => {
    const res = await authApi.register(payload);
    setUser(res.user);
    return res.user;
  }, []);

  const logout = useCallback(async () => {
    await authApi.logout();
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const profile = await authApi.me();
      setUser(profile);
    } catch {
      setUser(null);
    }
  }, []);

  const can = useCallback(
    (permission: Permission) => hasPermission(user?.role, permission),
    [user?.role],
  );

  return (
    <AuthContext.Provider
      value={{ user, loading, can, login, register, logout, refreshUser, refreshProfile: refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
