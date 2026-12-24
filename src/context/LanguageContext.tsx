import React, { useState, useEffect, ReactNode } from 'react';
import { translations } from '../data/translations';
import { LanguageContext, Language } from './useLanguage';

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt');

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && (savedLang === 'pt' || savedLang === 'en')) {
      setLanguage(savedLang);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = <T,>(path: string): T => {
    // Percorre as chaves como unknown (sem any), conferindo se ainda há um objeto a cada passo
    let result: unknown = translations[language];

    for (const key of path.split('.')) {
      const next = typeof result === 'object' && result !== null
        ? (result as Record<string, unknown>)[key]
        : undefined;
      // Chave inexistente: devolve o próprio caminho, para o erro aparecer na tela
      if (!next) return path as T;
      result = next;
    }
    return result as T;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
