'use client';

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import BackToTop from "./BackToTop";
import type { NavCategory } from "@/types";
import { getLocaleFromPathname } from "@/i18n/config";

export default function LayoutWrapper({
  children,
  categories,
}: {
  children: React.ReactNode;
  categories: NavCategory[];
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const locale = getLocaleFromPathname(pathname);

  useEffect(() => {
    try {
      sessionStorage.removeItem('kolorpaper_auto_reload_on_error');
    } catch {}
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
    }
  }, [pathname, locale]);

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <Header categories={categories} />
      <main>{children}</main>
      <Footer categories={categories} />
      <BackToTop />
    </>
  );
}
