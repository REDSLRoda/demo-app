import { useState } from 'react';
import { AuthContext } from './AuthContext';

export default function AuthProvider({ children }) {
  // On first load, check whether we were already logged in
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => localStorage.getItem('isLoggedIn') === 'true'
  );

  function login() {
    localStorage.setItem('isLoggedIn', 'true'); // survives a refresh
    setIsLoggedIn(true);
  }

  function logout() {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
  }

  // Everything inside the provider can use these three
  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}