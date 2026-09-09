import { useEffect, useState } from 'react';
import { request } from '../../api/client';

interface User {
  id: number;
  username: string;
  displayName: string;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    request<User>('/admin/me')
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setIsLoading(false));
  }, []);

  const login = async (username: string, password: string) => {
    const data = await request<User>('/admin/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    setUser(data);
    return data;
  };

  const logout = async () => {
    await request('/admin/logout', { method: 'POST' });
    setUser(null);
  };

  return { user, isLoading, login, logout };
}