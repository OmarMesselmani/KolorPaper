import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';
import { defaultLocale, isLocale, localeCookieName, locales } from '@/i18n/config';

const JWT_SECRET = process.env.JWT_SECRET;
const BOT_UA_PATTERN = /bot|crawl|spider|google|bing|yahoo|duckduck|slurp|yandex|baidu|lighthouse|headless|facebookexternalhit|twitterbot|whatsapp/i;

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // The /admin page renders the login form itself. Protect admin APIs here.
  const isAdminApi = pathname.startsWith('/api/admin');
  const isLoginRoute = pathname === '/api/admin/login';
  const isLogoutRoute = pathname === '/api/admin/logout';
  const isVerifyRoute = pathname === '/api/admin/verify-token';

  if (isAdminApi && !isLoginRoute && !isLogoutRoute && !isVerifyRoute) {
    const token = request.cookies.get('admin_token')?.value || request.headers.get('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
      if (!JWT_SECRET) {
        throw new Error('JWT_SECRET is not defined');
      }
      const secret = new TextEncoder().encode(JWT_SECRET);
      await jwtVerify(token, secret);
      return NextResponse.next();
    } catch {
      return NextResponse.json({ error: 'Unauthorized: Invalid token' }, { status: 401 });
    }
  }

  // Persist chosen language for returning human visitors without affecting SEO crawlers
  if (
    request.method === 'GET' &&
    !pathname.startsWith('/api') &&
    !pathname.startsWith('/admin') &&
    !pathname.startsWith('/_next') &&
    !pathname.startsWith('/blog/') &&
    !pathname.includes('.')
  ) {
    const savedLocale = request.cookies.get(localeCookieName)?.value;
    if (savedLocale && isLocale(savedLocale) && savedLocale !== defaultLocale) {
      const userAgent = request.headers.get('user-agent') || '';
      const hasLocalePrefix = locales.some(
        (loc) => loc !== defaultLocale && (pathname === `/${loc}` || pathname.startsWith(`/${loc}/`))
      );

      if (!hasLocalePrefix && !BOT_UA_PATTERN.test(userAgent)) {
        const redirectUrl = request.nextUrl.clone();
        redirectUrl.pathname = pathname === '/' ? `/${savedLocale}` : `/${savedLocale}${pathname}`;
        return NextResponse.redirect(redirectUrl);
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/api/admin/:path*', '/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
