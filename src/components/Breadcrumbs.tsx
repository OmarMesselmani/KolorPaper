import Link from "next/link";
import { defaultLocale, getLocaleFromPathname, localizeHref, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

export default function Breadcrumbs({ paths, locale }: { paths: { title: string, href: string }[]; locale?: Locale }) {
  const activeLocale = locale ?? (paths.length > 0 ? getLocaleFromPathname(paths[0].href) : defaultLocale);
  const dict = getDictionary(activeLocale);
  const homeHref = localizeHref('/', activeLocale);
  const homeUrl = homeHref === '/' ? siteUrl : `${siteUrl}${homeHref}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": dict.nav.home,
        "item": homeUrl
      },
      ...paths.map((path, index) => ({
        "@type": "ListItem",
        "position": index + 2,
        "name": path.title,
        "item": `${siteUrl}${path.href}`
      }))
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <nav className="max-w-[1240px] mx-auto px-6 print:hidden mt-4 pb-0" aria-label="Breadcrumb">
        <ol className="list-none p-0 flex flex-wrap gap-2 text-sm text-gray-500 dark:text-gray-400">
          <li>
            <Link href={homeHref} className="text-purple-600 dark:text-purple-400 no-underline hover:underline font-medium">{dict.nav.home}</Link>
          </li>
          {paths.map((path, index) => (
            <li key={index} className="flex gap-2">
              <span>/</span>
              <Link href={path.href} className={`no-underline font-medium ${index === paths.length - 1 ? 'text-inherit pointer-events-none' : 'text-purple-600 dark:text-purple-400 hover:underline'}`}>
                {path.title}
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
