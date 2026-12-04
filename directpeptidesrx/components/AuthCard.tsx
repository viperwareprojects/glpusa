import Link from "next/link";
import { googleConfigured, signIn } from "@/auth";
import Logo from "./Logo";
import Icon from "./Icon";

const errorText: Record<string, string> = {
  AccessDenied: "Google sign-in was cancelled or denied. Please try again.",
  Configuration: "Sign-in isn't available right now. Please try again shortly or contact our care team.",
  OAuthAccountNotLinked: "That email is already linked to another sign-in method.",
};

/** Official multicolor Google "G", per Google's sign-in branding guidelines. */
function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export default function AuthCard({
  mode,
  redirectTo = "/account",
  error,
}: {
  mode: "login" | "signup";
  redirectTo?: string;
  error?: string;
}) {
  const isSignup = mode === "signup";
  // Only allow same-site redirects.
  const target = redirectTo.startsWith("/") && !redirectTo.startsWith("//") ? redirectTo : "/account";

  return (
    <div className="mx-auto w-full max-w-[440px]">
      <div className="rounded-[28px] bg-white border border-line shadow-soft px-6 py-8 sm:px-9 sm:py-10">
        <div className="flex justify-center">
          <Logo height={22} />
        </div>
        <h1 className="mt-7 text-center text-[1.75rem] font-bold tracking-tight leading-tight">
          {isSignup ? "Create your account" : "Welcome back"}
        </h1>
        <p className="mt-2 text-center text-slate text-[15px]">
          {isSignup
            ? "Start your physician intake in minutes. No membership fee."
            : "Log in to check your intake, plan and care team messages."}
        </p>

        {error && (
          <p role="alert" className="mt-6 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] text-sm px-4 py-3">
            {errorText[error] ?? "Something went wrong signing you in. Please try again."}
          </p>
        )}

        {googleConfigured ? (
          <form
            className="mt-7"
            action={async () => {
              "use server";
              await signIn("google", { redirectTo: target });
            }}
          >
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 rounded-full border border-line bg-white px-5 py-3.5 text-[15px] font-semibold text-navy hover:bg-mist hover:border-navy/20 transition-colors"
            >
              <GoogleG />
              {isSignup ? "Sign up with Google" : "Continue with Google"}
            </button>
          </form>
        ) : (
          <div className="mt-7">
            <button
              type="button"
              disabled
              className="w-full flex items-center justify-center gap-3 rounded-full border border-line bg-mist px-5 py-3.5 text-[15px] font-semibold text-slate cursor-not-allowed"
            >
              <GoogleG />
              {isSignup ? "Sign up with Google" : "Continue with Google"}
            </button>
            <p className="mt-3 text-center text-xs text-slate">Google sign-in is being set up and will be available shortly.</p>
          </div>
        )}

        <ul className="mt-7 space-y-2.5 text-sm text-navy">
          {["Licensed U.S. physicians, 100% online", "HIPAA-compliant and encrypted", "We never post to your Google account"].map((x) => (
            <li key={x} className="flex items-center gap-2.5">
              <Icon name="check" className="w-4 h-4 text-blue shrink-0" />
              {x}
            </li>
          ))}
        </ul>

        <p className="mt-7 pt-6 border-t border-line text-center text-sm text-slate">
          {isSignup ? "Already have an account? " : "New to DirectPeptidesRx? "}
          <Link
            href={`${isSignup ? "/login" : "/signup"}${target !== "/account" ? `?callbackUrl=${encodeURIComponent(target)}` : ""}`}
            className="font-semibold text-blue hover:text-blue-deep"
          >
            {isSignup ? "Log in" : "Create an account"}
          </Link>
        </p>
      </div>
      <p className="mt-5 text-center text-xs text-slate leading-relaxed px-4">
        By continuing you agree to our{" "}
        <Link href="/legal/terms" className="underline">
          Terms
        </Link>
        ,{" "}
        <Link href="/legal/privacy" className="underline">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link href="/legal/telehealth-consent" className="underline">
          Telehealth Consent
        </Link>
        .
      </p>
    </div>
  );
}
