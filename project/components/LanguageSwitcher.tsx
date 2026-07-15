'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Globe } from 'lucide-react';
import { useLanguage, languageNames, Language } from '@/lib/i18n';

const options: Language[] = ['uz', 'ru', 'en'];

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 px-2 sm:px-3 py-1.5 sm:py-2 text-slate-300 hover:text-white transition-colors hover:bg-slate-800 rounded-lg text-xs sm:text-sm font-semibold"
      >
        <Globe size={16} />
        <span className="uppercase">{lang}</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-36 bg-slate-900 border border-slate-800 rounded-lg shadow-xl overflow-hidden z-50">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => {
                setLang(opt);
                setOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                lang === opt
                  ? 'bg-slate-800 text-white font-semibold'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {languageNames[opt]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
