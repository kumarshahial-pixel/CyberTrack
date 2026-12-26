import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('cybertrack_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyToken = async () => {
      const token = localStorage.getItem('cybertrack_token');
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await api.get('/auth/me');
        if (data.success && data.user) {
          setUser(data.user);
          localStorage.setItem('cybertrack_user', JSON.stringify(data.user));
        }
      } catch {
        localStorage.removeItem('cybertrack_token');
        localStorage.removeItem('cybertrack_user');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    verifyToken();
  }, []);

  const login = async (email, password, portal = 'user') => {
    const { data } = await api.post('/auth/login', { email, password, portal });
    if (data.success) {
      localStorage.setItem('cybertrack_token', data.token);
      localStorage.setItem('cybertrack_user', JSON.stringify(data.user));
      setUser(data.user);
    }
    return data;
  };

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload);
    if (data.success) {
      localStorage.setItem('cybertrack_token', data.token);
      localStorage.setItem('cybertrack_user', JSON.stringify(data.user));
      setUser(data.user);
    }
    return data;
  };

  const updateUserProfile = async (payload) => {
    const { data } = await api.put('/auth/profile', payload);
    if (data.success && data.user) {
      localStorage.setItem('cybertrack_user', JSON.stringify(data.user));
      setUser(data.user);
    }
    return data;
  };

  const logout = () => {
    localStorage.removeItem('cybertrack_token');
    localStorage.removeItem('cybertrack_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        login,
        register,
        updateUserProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
