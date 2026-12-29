import { createContext, useContext } from 'react';

// A shared "box" that any component can read from
export const AuthContext = createContext(null);

// Shortcut for reading the box
export function useAuth() {
  return useContext(AuthContext);
}