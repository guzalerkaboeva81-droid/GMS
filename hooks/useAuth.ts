
import { useState, useEffect, useCallback } from 'react';
import { User, Role } from '../types';
import { ADMIN_USERNAME, ADMIN_PASSWORD } from '../constants';

const useAuth = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('gms_currentUser');
      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('gms_currentUser');
    }
  }, []);

  const login = useCallback((username: string, password: string): { success: boolean, message: string } => {
    // Admin Login
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      const adminUser: User = { id: 'admin', username: ADMIN_USERNAME, role: Role.ADMIN };
      localStorage.setItem('gms_currentUser', JSON.stringify(adminUser));
      setCurrentUser(adminUser);
      return { success: true, message: 'Admin tizimga kirdi.' };
    }

    // Employee Login
    const storedUsers = localStorage.getItem('gms_users');
    const users: User[] = storedUsers ? JSON.parse(storedUsers) : [];
    const employee = users.find(u => u.username === username && u.password === password && u.role === Role.EMPLOYEE);

    if (employee) {
      localStorage.setItem('gms_currentUser', JSON.stringify(employee));
      setCurrentUser(employee);
      return { success: true, message: 'Xodim tizimga kirdi.' };
    }

    return { success: false, message: 'Login yoki parol xato.' };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('gms_currentUser');
    setCurrentUser(null);
  }, []);

  return { currentUser, login, logout };
};

export default useAuth;
