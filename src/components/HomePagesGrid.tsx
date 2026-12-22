'use client';

import { useState, useMemo, useEffect } from "react";
import { ColoringCardData } from "@/types";
import ColoringCard from "./ColoringCard";
import LoadMore from "./LoadMore";
import { defaultLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

interface HomePagesGridProps {
  newest: ColoringCardData[];
  mostDownloaded: ColoringCardData[];
  mostLiked: ColoringCardData[];
  locale?: Locale;
}

type Tab = "newest" | "downloads" | "likes";

export default function HomePagesGrid({ newest, mostDownloaded, mostLiked, locale = defaultLocale }: HomePagesGridProps) {
  const dict = getDictionary(locale);
  const tabs: { key: Tab; label: string }[] = [
    { key: "newest", label: dict.home.tabs.newest },
    { key: "downloads", label: dict.home.tabs.downloads },
    { key: "likes", label: dict.home.tabs.likes },
  ];
  const [activeTab, setActiveTab] = useState<Tab>("newest");
  const [step, setStep] = useState(12);
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    const handleResize = () => {
      const isDesktop = window.innerWidth >= 1024;
      const currentStep = isDesktop ? 15 : 12;
      setStep(currentStep);
      setVisibleCount(prev => {
        // Automatically adjust the initial visible count so the grid is perfectly full
        if (prev === 12 && isDesktop) return 15;
        if (prev === 15 && !isDesktop) return 12;
        return prev;
      });
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Data is already sorted server-side, just pick the right list
  const sorted = useMemo(() => {
    if (activeTab === "downloads") return mostDownloaded;
    if (activeTab === "likes") return mostLiked;
    return newest;
  }, [newest, mostDownloaded, mostLiked, activeTab]);

  const MAX_CARDS = 120;
  const visible = sorted.slice(0, Math.min(visibleCount, MAX_CARDS));
  const hasMore = visibleCount < sorted.length && visibleCount < MAX_CARDS;

  return (
    <div className="max-w-[1240px] mx-auto px-6 mt-16 sm:mt-24 transition-all duration-300">
      <h2 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-br from-purple-600 to-pink-500 bg-clip-text text-transparent text-center pb-2 mb-6">
        {dict.home.startJourney}
      </h2>
      <div className="flex items-center justify-center gap-1 mb-8 border-b border-black/5 dark:border-white/5">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => { setActiveTab(tab.key); setVisibleCount(step); }}
            className={`px-8 py-4 text-base font-bold border-b-2 transition-all duration-300 cursor-pointer bg-transparent ${activeTab === tab.key
                ? "border-purple-600 text-purple-600"
                : "border-transparent text-gray-600 hover:text-gray-800 dark:text-gray-300 dark:hover:text-gray-100"
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-8 pb-8">
        {visible.map((page) => (
          <ColoringCard key={page.id} page={page} locale={locale} />
        ))}
      </div>

      {hasMore && (
        <LoadMore 
          onClick={() => setVisibleCount(prev => Math.min(prev + step, sorted.length, MAX_CARDS))} 
          label={dict.home.seeMore} 
        />
      )}
    </div>
  );
}
