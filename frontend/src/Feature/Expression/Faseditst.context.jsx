import { useState, createContext } from 'react';

// 1. Context create kiya
export const Songpcontext = createContext(null);

export const SongProvider = ({ children }) => {
  const [loading, setloading] = useState(false);
  const [song, setsong] = useState(null);

  return <Songpcontext.Provider value={{ loading, setloading, song, setsong }}>{children}</Songpcontext.Provider>;
};
