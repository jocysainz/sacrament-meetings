import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { authConfig } from './auth.config';

const ADMIN_EMAIL =
  process.env.ADMIN_EMAIL ?? 'bishopric@oakridgeward.org';
const ADMIN_PASSWORD =
  process.env.ADMIN_PASSWORD ?? 'WardPlanner2026!';

const cachedPasswordHashPromise = bcrypt.hash(ADMIN_PASSWORD, 10);

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: 'Ward Leadership Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const parsed = z
          .object({
            email: z.string().email(),
            password: z.string().min(6),
          })
          .safeParse(credentials);

        if (!parsed.success) return null;

        const { email, password } = parsed.data;
        if (email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
          return null;
        }

        const passwordHash = await cachedPasswordHashPromise;
        const passwordsMatch = await bcrypt.compare(password, passwordHash);

        if (!passwordsMatch) return null;

        return {
          id: 'ward-admin-1',
          name: 'Oak Ridge Bishopric',
          email: ADMIN_EMAIL,
        };
      },
    }),
  ],
});