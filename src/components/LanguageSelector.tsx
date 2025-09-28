'use client';

import { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { Language } from '@/lib/translations';
import { ChevronDown } from 'lucide-react';

const languageLabels = {
  pt: '🇧🇷 PT',
  en: '🇺🇸 EN',
  es: '🇪🇸 ES'
};

export function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-black bg-white/80 hover:bg-white/90 hover:text-gray-700 rounded-lg shadow-sm border border-gray-200 backdrop-blur-sm transition-all duration-200"
        aria-label="Select language"
      >
        {languageLabels[language]}
        <ChevronDown className="h-3 w-3" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-28 bg-white border border-gray-300 rounded-lg shadow-xl z-50 backdrop-blur-sm">
          {Object.entries(languageLabels).map(([lang, label]) => (
            <button
              key={lang}
              onClick={() => handleLanguageChange(lang as Language)}
              className={`w-full text-left px-3 py-2.5 text-sm text-black hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg transition-colors ${
                language === lang ? 'bg-gray-100 font-semibold text-gray-900' : 'font-medium'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {/* Overlay to close dropdown when clicking outside */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}