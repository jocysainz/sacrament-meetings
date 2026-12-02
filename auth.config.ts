import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const pathname = nextUrl.pathname;

      const isProtected =
        pathname === '/meetings/new' ||
        pathname.startsWith('/meetings/new/') ||
        /^\/meetings\/[^/]+\/edit(\/.*)?$/.test(pathname);

      if (isProtected) {
        if (isLoggedIn) return true;
        return false; // Redirects unauthenticated users to /login?callbackUrl=...
      }

      if (isLoggedIn && pathname === '/login') {
        return Response.redirect(new URL('/meetings', nextUrl));
      }

      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;