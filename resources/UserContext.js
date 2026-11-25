import { createContext, useContext } from 'react';

export const UserContext = createContext({
  user: { name: '', email: '' },
  setUser: () => {},
});

export const useUser = () => useContext(UserContext);

export const initialsOf = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
