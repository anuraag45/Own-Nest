import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(api.getUser());
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      if (api.getToken()) {
        const data = await api.getMe();
        setProfile(data);
        setUser({
          id: data.id,
          role: data.role,
          fullName: data.full_name,
          email: data.email,
          phone: data.phone,
          tenantId: data.tenant_id,
          roomNumber: data.room_number,
        });
      }
    } catch (err) {
      console.warn('Profile fetch failed:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();

    const handleUnauthorized = () => {
      setUser(null);
      setProfile(null);
    };

    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
  }, []);

  const login = async (identifier, password) => {
    setLoading(true);
    try {
      const data = await api.login(identifier, password);
      // Immediately set user to avoid screen bounce
      const initialUser = {
        id: data.user_id,
        role: data.role,
        fullName: data.full_name,
      };
      setUser(initialUser);

      // Fetch enriched profile details
      try {
        const me = await api.getMe();
        setProfile(me);
        setUser({
          id: me.id,
          role: me.role,
          fullName: me.full_name,
          email: me.email,
          phone: me.phone,
          tenantId: me.tenant_id,
          roomNumber: me.room_number,
        });
      } catch (profileErr) {
        console.warn('getMe failed, using token payload:', profileErr);
      }

      return data;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    api.clearTokens();
    setUser(null);
    setProfile(null);
  };

  const isAdmin = user?.role === 'OWNER' || user?.role === 'MANAGER';
  const isTenant = user?.role === 'TENANT';

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        isAdmin,
        isTenant,
        login,
        logout,
        refreshProfile: fetchProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
