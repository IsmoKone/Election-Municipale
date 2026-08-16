import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const isLoggedIn = request.cookies.get('isLoggedIn')?.value;
  const { pathname } = request.nextUrl;

  const isDashboardPage = pathname.startsWith('/');
  const isLoginPage = pathname === '/';

  // 1. Si l'utilisateur n'est pas connecté et tente d'accéder au dashboard (y compris boxReception)
  if (isDashboardPage && !isLoggedIn) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // 2. Si l'utilisateur est DÉJÀ connecté et tente d'aller sur la page de connexion
  if (isLoginPage && isLoggedIn) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

// Configuration simplifiée et correcte du matcher
export const config = {
  matcher: [
    '/:path*', // Bloque tout ce qui commence par /dashboard (y compris /dashboard/boxReception)
    '/'
  ],
};