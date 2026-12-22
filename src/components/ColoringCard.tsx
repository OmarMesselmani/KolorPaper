'use client';

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { ColoringCardData } from "@/types";
import { defaultLocale, localizeHref, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

function formatCount(n: number): string {
  if (n >= 1_000_000) {
    const formatted = (n / 1_000_000).toFixed(1);
    return `${formatted.endsWith('.0') ? formatted.slice(0, -2) : formatted}M`;
  }
  if (n >= 1_000) {
    const formatted = (n / 1_000).toFixed(1);
    return `${formatted.endsWith('.0') ? formatted.slice(0, -2) : formatted}K`;
  }
  return String(n);
}

let rateLimitCheckPromise: Promise<any> | null = null;
let lastRateLimitCheckTime = 0;
const printImageUrlCache = new Map<string, string>();

export default function ColoringCard({ page, decorativeImage = false, locale = defaultLocale }: { page: ColoringCardData; decorativeImage?: boolean; locale?: Locale }) {
  const dict = getDictionary(locale);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(page.likes || 0);
  const [isPrinting, setIsPrinting] = useState(false);
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [nextAvailableTime, setNextAvailableTime] = useState<string | null>(null);
  const [remainingTime, setRemainingTime] = useState<{ hours: number, minutes: number } | null>(null);

  useEffect(() => {
    if (!nextAvailableTime) return;
    
    const calculateRemaining = () => {
      const now = new Date().getTime();
      const available = new Date(nextAvailableTime).getTime();
      const diff = available - now;
      
      if (diff <= 0) {
        setIsRateLimited(false);
        setNextAvailableTime(null);
        setRemainingTime(null);
      } else {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        if (hours === 0 && minutes === 0) {
          setRemainingTime({ hours: 0, minutes: 1 });
        } else {
          setRemainingTime({ hours, minutes });
        }
      }
    };

    calculateRemaining();
    const interval = setInterval(calculateRemaining, 60000);
    return () => clearInterval(interval);
  }, [nextAvailableTime]);

  useEffect(() => {
    const checkRateLimit = async () => {
      try {
        const now = Date.now();
        if (!rateLimitCheckPromise || now - lastRateLimitCheckTime > 60000) {
           const API_URL = process.env.NEXT_PUBLIC_API_URL || '/api';
           rateLimitCheckPromise = fetch(`${API_URL}/pages/${page.slug}/download`).then(res => res.json());
           lastRateLimitCheckTime = now;
        }
        const data = await rateLimitCheckPromise;
        if (data.limited) {
          setIsRateLimited(true);
          if (data.nextAvailableTime) {
            setNextAvailableTime(data.nextAvailableTime);
          }
        }
      } catch (err) {
        console.error("Failed to check limit", err);
      }
    };
    checkRateLimit();
  }, [page.slug]);

  useEffect(() => {
    try {
      const storedLikes = localStorage.getItem("kolorpaper-likes");
      if (storedLikes) {
        const likedSlugs = JSON.parse(storedLikes) as string[];
        if (likedSlugs.includes(page.slug)) {
          setLiked(true);
        }
      }
    } catch (e) {
      console.error("Failed to read likes from localStorage", e);
    }
  }, [page.slug]);

  // Keep likesCount in sync with page.likes changes
  useEffect(() => {
    setLikesCount(page.likes || 0);
  }, [page.likes]);

  const handleLike = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const nextLiked = !liked;
    setLiked(nextLiked);
    setLikesCount(prev => nextLiked ? prev + 1 : Math.max(0, prev - 1));

    // Update localStorage
    try {
      const storedLikes = localStorage.getItem("kolorpaper-likes");
      let likedSlugs: string[] = [];
      if (storedLikes) {
        likedSlugs = JSON.parse(storedLikes) as string[];
      }

      if (nextLiked) {
        if (!likedSlugs.includes(page.slug)) {
          likedSlugs.push(page.slug);
        }
      } else {
        likedSlugs = likedSlugs.filter(s => s !== page.slug);
      }
      localStorage.setItem("kolorpaper-likes", JSON.stringify(likedSlugs));
    } catch (err) {
      console.error("Failed to save likes to localStorage", err);
    }

    // Call backend API
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "/api";
    try {
      const res = await fetch(`${API_URL}/pages/${page.slug}/like`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: nextLiked ? "like" : "unlike",
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data && typeof data.likes === 'number') {
          setLikesCount(data.likes);
        }
        if (data && typeof data.liked === 'boolean') {
          setLiked(data.liked);
        }
      }
    } catch (error) {
      console.error("Failed to like:", error);
    }
  };

  const handlePrint = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isPrinting) return;

    setIsPrinting(true);
    const API_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

    let fullImageUrl = printImageUrlCache.get(page.slug) || '';
    if (!fullImageUrl) {
      try {
        const pageRes = await fetch(`${API_URL}/pages/${encodeURIComponent(page.slug)}`);
        if (pageRes.ok) {
          const pageData = await pageRes.json();
          if (pageData?.imageUrl) {
            fullImageUrl = pageData.imageUrl;
            printImageUrlCache.set(page.slug, fullImageUrl);
          }
        }
      } catch (err) {
        console.error("Failed to fetch full image URL for printing", err);
      }
    }
    if (!fullImageUrl) {
      fullImageUrl = page.thumbnailUrl;
    }

    // Check if we already have a print container
    let printContainer = document.getElementById('print-container');
    if (!printContainer) {
      printContainer = document.createElement('div');
      printContainer.id = 'print-container';
      document.body.appendChild(printContainer);
      
      const style = document.createElement('style');
      style.innerHTML = `
        @media print {
          body > *:not(#print-container) {
            display: none !important;
          }
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            background-color: white !important;
          }
          #print-container {
            display: flex !important;
            align-items: center;
            justify-content: center;
            width: 100%;
            height: 100vh;
          }
          #print-container img {
            max-width: 100%;
            max-height: 100vh;
            object-fit: contain;
          }
          @page { margin: 0; size: auto; }
        }
        @media screen {
          #print-container {
            position: absolute !important;
            width: 1px !important;
            height: 1px !important;
            overflow: hidden !important;
            clip: rect(0, 0, 0, 0) !important;
            white-space: nowrap !important;
            border: 0 !important;
            opacity: 0 !important;
            pointer-events: none !important;
          }
        }
      `;
      document.head.appendChild(style);
    }

    printContainer.innerHTML = `<img src="${fullImageUrl}" />`;

    const img = printContainer.querySelector('img');
    if (img) {
      let printed = false;
      const triggerPrint = () => {
        setIsPrinting(false);
        // Small delay allows React to render the disabled state off and paint the image
        setTimeout(() => window.print(), 50);
      };

      img.onload = () => {
        if (printed) return;
        printed = true;
        triggerPrint();
      };
      img.onerror = () => {
        if (printed) return;
        printed = true;
        setIsPrinting(false);
        console.error("Failed to load image for printing");
      };
      
      if (img.complete) {
        if (!printed) {
          printed = true;
          triggerPrint();
        }
      }
    } else {
      setIsPrinting(false);
      setTimeout(() => window.print(), 50);
    }

    // Track print event as download on backend
    fetch(`${API_URL}/pages/${page.slug}/download`, { method: 'POST' })
      .then(res => {
        if (res.status === 429) {
          setIsRateLimited(true);
          return res.json().then(data => {
            if (data.nextAvailableTime) {
              setNextAvailableTime(data.nextAvailableTime);
            }
          });
        }
      })
      .catch(err => console.error("Failed to track print download", err));
  };

  const [isNew, setIsNew] = useState(false);
  useEffect(() => {
    if (page.createdAt) {
      setIsNew((Date.now() - new Date(page.createdAt).getTime()) < 7 * 24 * 60 * 60 * 1000);
    }
  }, [page.createdAt]);
  const baseHref = page.subCategorySlug ? `/${page.categorySlug}/${page.subCategorySlug}/${page.slug}` : `/${page.categorySlug}/${page.slug}`;
  return (
    <Link href={localizeHref(baseHref, locale)} className="block bg-white dark:bg-gray-900 rounded-2xl border border-black/5 dark:border-white/5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_15px_-3px_rgba(124,58,237,0.1),0_4px_6px_-2px_rgba(124,58,237,0.05)] hover:border-purple-600/20 dark:hover:border-purple-500/30 group relative">
      <div className="w-full aspect-[3/4] overflow-hidden rounded-t-2xl bg-gray-50 dark:bg-gray-800 border-b border-black/5 dark:border-white/5 relative">
        <div className="relative w-full h-full">
          <Image
            src={page.thumbnailUrl}
            alt={decorativeImage ? "" : (page.imageAlt || page.title)}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            draggable={false}
            className="object-cover transition-transform duration-500 group-hover:scale-105 pointer-events-none select-none"
          />
        </div>

        {/* Badge (Right) */}
        {isNew && (
          <span className="absolute bottom-3 left-3 z-10 text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-md bg-purple-600 text-white">
            {dict.coloringPage.newBadge}
          </span>
        )}
      </div>

      {/* Buttons (Top Right) */}
      <div className="absolute top-3 right-3 z-10 flex gap-2 print:hidden">
          {/* Like Button */}
          <button
            onClick={handleLike}
            className="w-9 h-9 rounded-full bg-white dark:bg-gray-950 border border-black/5 dark:border-white/10 flex items-center justify-center shadow-md cursor-pointer transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 group/btn"
            aria-label="Like coloring page"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill={liked ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`transition-all duration-300 ${liked ? 'text-red-500 scale-110' : 'text-gray-400 dark:text-gray-500 group-hover/btn:text-red-500 group-hover/btn:scale-110'}`}
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          </button>

          {/* Print Button */}
          <button
            onClick={handlePrint}
            disabled={isPrinting || isRateLimited}
            className="w-9 h-9 rounded-full bg-white dark:bg-gray-950 border border-black/5 dark:border-white/10 flex items-center justify-center shadow-md cursor-pointer transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 hover:bg-gradient-to-tr hover:from-violet-600 hover:to-indigo-600 hover:text-white hover:border-transparent text-gray-500 dark:text-gray-400 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:scale-100 disabled:hover:bg-white disabled:dark:hover:bg-gray-950 disabled:hover:text-gray-500 disabled:dark:hover:text-gray-400 disabled:hover:border-black/5 disabled:dark:hover:border-white/10 group/printbtn relative"
            aria-label="Print coloring page"
          >
            {isRateLimited && (
              <div className="absolute bottom-full right-0 mb-2 w-max px-3 py-1.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-bold rounded-lg opacity-0 invisible group-hover/printbtn:opacity-100 group-hover/printbtn:visible transition-all duration-300 shadow-xl pointer-events-none z-50">
                {remainingTime 
                  ? `Please wait ${remainingTime.hours > 0 ? `${remainingTime.hours}h ` : ''}${remainingTime.minutes}m`
                  : 'Please wait 6 hours'}
                <div className="absolute top-full right-3 border-4 border-transparent border-t-gray-900 dark:border-t-white"></div>
              </div>
            )}
            {isPrinting ? (
              <svg className="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                stroke="currentColor"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 6 2 18 2 18 9"></polyline>
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                <rect x="6" y="14" width="12" height="8"></rect>
              </svg>
            )}
          </button>
        </div>
      {/* </div> This div was closing the image container but we moved the buttons out so it's already closed */}
      <div className="p-5 bg-white dark:bg-gray-900 flex flex-col gap-3 rounded-b-2xl">
        <h3 className="font-bold text-xs md:text-sm text-gray-900 dark:text-white m-0 truncate">{page.title}</h3>
        
        {/* Stats Footer */}
        <div className="hidden items-center gap-4 text-xs font-semibold text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-1.5 group/stat hover:text-purple-600 transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-70 group-hover/stat:opacity-100 group-hover/stat:scale-110 transition-all">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span>{page.views !== undefined ? formatCount(page.views) : '0'}</span>
          </div>
          
          <div className="flex items-center gap-1.5 group/stat hover:text-orange-500 transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-70 group-hover/stat:opacity-100 group-hover/stat:scale-110 transition-all">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>{page.downloads !== undefined ? formatCount(page.downloads) : '0'}</span>
          </div>
          
          <div className="flex items-center gap-1.5 group/stat hover:text-red-500 transition-colors">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill={liked ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`transition-all duration-300 ${liked ? 'text-red-500 scale-110' : 'opacity-70 group-hover/stat:opacity-100 group-hover/stat:scale-110'}`}
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
            <span className={liked ? 'text-red-500 font-extrabold' : ''}>{likesCount !== undefined ? formatCount(likesCount) : '0'}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
