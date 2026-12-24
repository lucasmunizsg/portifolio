import { createContext, useContext } from 'react';

// Separado do LanguageProvider para o Fast Refresh do Vite funcionar no arquivo do componente

export type Language = 'pt' | 'en';

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  // T é o formato esperado da tradução (texto por padrão; listas informam o tipo, ex: string[])
  t: <T = string>(key: string) => T;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
