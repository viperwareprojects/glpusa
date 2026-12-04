import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

/**
 * Google sign-in / sign-up via Auth.js.
 * Sessions live in an encrypted cookie (JWT), so no database is needed yet. The first Google sign-in is the sign-up.
 *
 * Required environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   AUTH_SECRET          random string used to encrypt the session cookie
 *   AUTH_GOOGLE_ID       OAuth client ID from Google Cloud Console
 *   AUTH_GOOGLE_SECRET   OAuth client secret from Google Cloud Console
 * Authorized redirect URI in Google Cloud: https://<your-domain>/api/auth/callback/google
 */
export const googleConfigured = Boolean(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET);

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: googleConfigured ? [Google({ authorization: { params: { prompt: "select_account" } } })] : [],
  pages: { signIn: "/login", error: "/login" },
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  trustHost: true,
});
