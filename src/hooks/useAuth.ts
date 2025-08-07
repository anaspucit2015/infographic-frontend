import { useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  name?: string;
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is logged in on component mount
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Error parsing user data:', error);
        logout();
      }
    }
  }, []);

  const login = (userData: User, token: string) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    setIsAuthenticated(true);
  };

  const tempStaticLogin = (email: string, password: string) => {
    if (email === 'test@example.com' && password === 'test123') {
      const staticUser: User = {
        id: 'temp_user_123',
        email: email,
        name: 'Test User',
      };
      
      const tempToken = 'temp_token_' + Date.now();
      
      login(staticUser, tempToken);
      
      console.log('Temporary static login successful:', staticUser);
      
      return { success: true, message: 'Login successful' };
    } else {
      return { success: false, message: 'Invalid credentials. Use test@example.com / test123' };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsAuthenticated(false);
  };

  return {
    user,
    isAuthenticated,
    login,
    tempStaticLogin,
    logout,
  };
}; 