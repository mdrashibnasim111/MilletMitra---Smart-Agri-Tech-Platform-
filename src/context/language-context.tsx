
'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { translateText as translateTextFlow, translateObject as translateObjectFlow, TranslateTextInput } from '@/ai/flows/translate-text-flow';

type Language = {
  id: string;
  name: string;
};

const languages: Language[] = [
  { id: 'en', name: 'English' },
  { id: 'hi', name: 'Hindi' },
  { id: 'es', name: 'Spanish' },
  { id: 'fr', name: 'French' },
  { id: 'de', name: 'German' },
  { id: 'mr', name: 'Marathi' },
  { id: 'ta', name: 'Tamil' },
  { id: 'te', name: 'Telugu' },
  { id: 'kn', name: 'Kannada' },
  { id: 'pa', name: 'Punjabi' },
];

const languageCodeToName: { [key: string]: string } = {
    en: 'English',
    hi: 'Hindi',
    es: 'Spanish',
    fr: 'French',
    de: 'German',
    mr: 'Marathi',
    ta: 'Tamil',
    te: 'Telugu',
    kn: 'Kannada',
    pa: 'Punjabi',
};

interface LanguageContextType {
  language: string; // The language code (e.g., 'en', 'hi')
  setLanguage: (language: string) => void;
  languages: Language[];
  translateText: (text: string, sourceLang: string, targetLangCode: string) => Promise<string>;
  translateObject: <T extends object>(obj: T, sourceLang: string, targetLangCode: string) => Promise<T>;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState('en');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem('language');
      if (savedLanguage) {
        setLanguageState(JSON.parse(savedLanguage));
      }
    } catch (e) {
      console.error("Failed to parse language from localStorage", e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('language', JSON.stringify(language));
    }
  }, [language, isLoading]);

  const setLanguage = (lang: string) => {
    setLanguageState(lang);
  };

  const translateText = useCallback(async (text: string, sourceLang: string, targetLangCode: string): Promise<string> => {
    if (!text || sourceLang.toLowerCase() === languageCodeToName[targetLangCode]?.toLowerCase()) {
        return text;
    }

    try {
        const targetLanguageName = languageCodeToName[targetLangCode] || targetLangCode;
        const response = await translateTextFlow({
            text,
            sourceLanguage: sourceLang,
            targetLanguage: targetLanguageName
        });
        return response.translatedText || text;
    } catch (error) {
        console.error("AI translation failed:", error);
        return text; // Fallback to original text on error
    }
  }, []);

  const translateObject = useCallback(async <T extends object>(obj: T, sourceLang: string, targetLangCode: string): Promise<T> => {
    const targetLanguageName = languageCodeToName[targetLangCode];
    if (!targetLanguageName || sourceLang.toLowerCase() === targetLanguageName.toLowerCase()) {
        return obj;
    }

    try {
        const response = await translateObjectFlow({
            jsonString: JSON.stringify(obj),
            sourceLanguage: sourceLang,
            targetLanguage: targetLanguageName,
        });

        if (response.translatedJsonString) {
            return JSON.parse(response.translatedJsonString) as T;
        }
        return obj;
    } catch (error) {
        console.error("AI object translation failed:", error);
        return obj; // Fallback to original object on error
    }
  }, []);


  return (
    <LanguageContext.Provider value={{ language, setLanguage, languages, translateText, translateObject }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
