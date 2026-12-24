'use client';

import { useState, useRef, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  type Locale,
  getLocaleFromPathname,
  localizeHref,
  localeCookieName,
} from '@/i18n/config';

const USFlag = () => (
  <svg className="w-6 h-[18px] rounded-sm object-cover shadow-[0_1px_2px_rgba(0,0,0,0.1)] shrink-0" viewBox="0 0 741 390" aria-hidden="true">
    <rect width="741" height="390" fill="#bf0a30"/>
    <path d="M0 30h741M0 90h741M0 150h741M0 210h741M0 270h741M0 330h741" stroke="#fff" strokeWidth="30"/>
    <rect width="296" height="210" fill="#002868"/>
    <g fill="#fff">
      {[...Array(5)].map((_, i) => (
        [...Array(6)].map((_, j) => (
          <circle key={`${i}-${j}`} cx={25 + j * 48} cy={20 + i * 42} r="6" />
        ))
      ))}
    </g>
  </svg>
);

const SpainFlag = () => (
  <svg className="w-6 h-[18px] rounded-sm object-cover shadow-[0_1px_2px_rgba(0,0,0,0.1)] shrink-0" viewBox="0 0 750 500" aria-hidden="true">
    <rect width="750" height="500" fill="#c60b1e"/>
    <rect y="125" width="750" height="250" fill="#ffc400"/>
  </svg>
);

const PortugalFlag = () => (
  <svg className="w-6 h-[18px] rounded-sm object-cover shadow-[0_1px_2px_rgba(0,0,0,0.1)] shrink-0" viewBox="0 0 600 400" aria-hidden="true">
    <rect width="240" height="400" fill="#006600"/>
    <rect x="240" width="360" height="400" fill="#ff0000"/>
    <circle cx="240" cy="200" r="80" fill="#ffff00"/>
    <rect x="204" y="160" width="72" height="80" rx="14" fill="#ff0000"/>
    <rect x="218" y="174" width="44" height="52" rx="8" fill="#ffffff"/>
    <circle cx="240" cy="200" r="6" fill="#003399"/>
  </svg>
);

const GermanyFlag = () => (
  <svg className="w-6 h-[18px] rounded-sm object-cover shadow-[0_1px_2px_rgba(0,0,0,0.1)] shrink-0" viewBox="0 0 5 3" aria-hidden="true">
    <rect width="5" height="1" y="0" fill="#000000"/>
    <rect width="5" height="1" y="1" fill="#dd0000"/>
    <rect width="5" height="1" y="2" fill="#ffce00"/>
  </svg>
);

const FranceFlag = () => (
  <svg className="w-6 h-[18px] rounded-sm object-cover shadow-[0_1px_2px_rgba(0,0,0,0.1)] shrink-0" viewBox="0 0 3 2" aria-hidden="true">
    <rect width="1" height="2" x="0" fill="#002395"/>
    <rect width="1" height="2" x="1" fill="#ffffff"/>
    <rect width="1" height="2" x="2" fill="#ed2939"/>
  </svg>
);

const languages: { code: Locale; name: string; label: string; flag: React.ReactNode }[] = [
  { code: 'en', name: 'English', label: 'English', flag: <USFlag /> },
  { code: 'es', name: 'Español', label: 'Español', flag: <SpainFlag /> },
  { code: 'pt', name: 'Português', label: 'Português', flag: <PortugalFlag /> },
  { code: 'de', name: 'Deutsch', label: 'Deutsch', flag: <GermanyFlag /> },
  { code: 'fr', name: 'Français', label: 'Français', flag: <FranceFlag /> },
];

export default function LanguageSwitcher({ onSelectLanguage }: { onSelectLanguage?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLocale = getLocaleFromPathname(pathname);
  const selectedLang = languages.find((lang) => lang.code === currentLocale) ?? languages[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (lang: (typeof languages)[number]) => {
    setIsOpen(false);
    onSelectLanguage?.();

    // Persist preference for future visits (cookie for middleware + localStorage backup)
    document.cookie = `${localeCookieName}=${lang.code}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
    try {
      localStorage.setItem(localeCookieName, lang.code);
    } catch {}

    if (lang.code === currentLocale) return;

    const search = typeof window !== 'undefined' ? window.location.search : '';
    const hash = typeof window !== 'undefined' ? window.location.hash : '';
    const targetPath = localizeHref(pathname || '/', lang.code);
    router.push(`${targetPath}${search}${hash}`);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        className="flex items-center justify-between gap-2.5 px-3.5 py-2 bg-white dark:bg-gray-900 border border-purple-600/10 dark:border-white/10 rounded-xl cursor-pointer font-semibold text-sm text-gray-800 dark:text-gray-100 transition-all duration-300 shadow-sm w-[150px] font-inherit hover:border-purple-600 dark:hover:border-purple-500 hover:shadow-[0_10px_15px_-3px_rgba(124,58,237,0.1),0_4px_6px_-2px_rgba(124,58,237,0.05)] dark:hover:shadow-[0_10px_15px_-3px_rgba(168,85,247,0.15)] hover:-translate-y-[1px]"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select language"
      >
        <div className="flex items-center gap-2.5">
          {selectedLang.flag}
          <span>{selectedLang.label}</span>
        </div>
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-transform duration-200 ease-in-out ${isOpen ? 'rotate-180' : 'rotate-0'}`}
        >
          <path d="m6 9 6 6 6-6"/>
        </svg>
      </button>

      {isOpen && (
        <div
          className="absolute top-[calc(100%+8px)] right-0 rtl:right-auto rtl:left-0 w-[150px] bg-white/95 dark:bg-gray-900/95 backdrop-blur-md rounded-2xl border border-purple-600/10 dark:border-white/10 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] overflow-hidden z-[1000]"
          role="listbox"
        >
          {languages.map((lang) => (
            <button
              key={lang.code}
              type="button"
              className={`flex items-center gap-2.5 px-3.5 py-2.5 cursor-pointer transition-all duration-200 w-full border-none bg-transparent font-inherit text-sm text-left rtl:text-right rtl:flex-row-reverse text-gray-800 dark:text-gray-200 hover:bg-purple-600/5 dark:hover:bg-purple-500/10 hover:text-purple-600 dark:hover:text-purple-400 ${selectedLang.code === lang.code ? 'bg-purple-600/10 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 font-bold' : ''}`}
              onClick={() => handleSelect(lang)}
              role="option"
              aria-selected={selectedLang.code === lang.code}
            >
              {lang.flag}
              <span>{lang.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
