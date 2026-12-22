'use client';

import { useState } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import SearchFilters from './SearchFilters';
import { getLocaleFromPathname } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';

export default function FilterDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const dict = getDictionary(locale);

  const currentDifficulty = searchParams.get('difficulty') || '';
  const currentAgeGroup = searchParams.get('ageGroup') || '';
  const currentStyle = searchParams.get('style') || '';
  const currentQuery = searchParams.get('q') || '';

  const hasActiveFilters = !!(currentDifficulty || currentAgeGroup || currentStyle);

  const handleButtonClick = () => {
    if (hasActiveFilters) {
      const params = new URLSearchParams(searchParams.toString());
      params.delete('difficulty');
      params.delete('ageGroup');
      params.delete('style');
      router.push(`${pathname}?${params.toString()}`);
    } else {
      setIsOpen(true);
    }
  };

  return (
    <>
      <button
        onClick={handleButtonClick}
        className={`flex items-center gap-1.5 sm:gap-2 px-4 py-2 sm:px-6 sm:py-2.5 text-sm sm:text-base border rounded-lg sm:rounded-xl font-bold transition-all shadow-sm cursor-pointer ${
          hasActiveFilters
            ? 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-950/40 hover:border-red-300'
            : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-purple-600 dark:hover:border-purple-500 hover:text-purple-600 dark:hover:text-purple-400'
        }`}
      >
        {hasActiveFilters ? (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
            {dict.filters.clear}
          </>
        ) : (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
            </svg>
            {dict.filters.title}
          </>
        )}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 sm:p-6 print:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Drawer/Modal Content */}
          <div className="relative w-full max-w-sm max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-3xl shadow-2xl z-10 border border-black/5 dark:border-white/10">
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 p-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors cursor-pointer border-none z-20"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            
            {/* The filters component without its default sticky wrapper styles */}
            <SearchFilters className="p-6 pt-2" onClose={() => setIsOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
