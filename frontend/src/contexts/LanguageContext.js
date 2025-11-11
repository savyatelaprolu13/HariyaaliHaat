// src/contexts/LanguageContext.js
import React, { createContext, useState } from 'react';

export const LanguageContext = createContext();

// LanguageProvider component to provide language state to the app
export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en'); // default language

  const toggleLanguage = (newLanguage) => {
    setLanguage(newLanguage);
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};