import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";
import Icon from "@/components/Icon";

export const metadata: Metadata = { title: "Your account" };

export default async function AccountPage() {
  const session = await auth();
  const user = session?.user;
  if (!user) redirect("/login?callbackUrl=/account");
  const first = user.name?.split(" ")[0] ?? "there";

  return (
    <section className="hero-glow min-h-[80vh] px-4 py-12 md:py-20">
      <div className="mx-auto max-w-[720px]">
        <p className="eyebrow mb-3">Your account</p>
        <h1 className="display text-4xl md:text-5xl">
          Hi, <em>{first}.</em>
        </h1>

        <div className="mt-8 rounded-[28px] bg-white border border-line shadow-soft p-6 sm:p-8">
          <div className="flex items-center gap-4">
            {user.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={user.image} alt="" width={56} height={56} referrerPolicy="no-referrer" className="w-14 h-14 rounded-full" />
            ) : (
              <span className="w-14 h-14 rounded-full bg-sky text-blue flex items-center justify-center text-xl font-bold">
                {first.charAt(0).toUpperCase()}
              </span>
            )}
            <div className="min-w-0">
              <p className="font-semibold text-lg truncate">{user.name}</p>
              <p className="text-slate text-sm truncate">{user.email}</p>
            </div>
            <span className="ml-auto hidden sm:inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-xs font-semibold text-navy">
              <svg viewBox="0 0 48 48" width="14" height="14" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
              Google account
            </span>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 gap-3">
            <Link href="/get-started" className="rounded-2xl border border-line p-5 hover:border-blue/40 hover:bg-sky-2 transition-colors">
              <Icon name="stethoscope" className="w-6 h-6 text-blue" />
              <p className="mt-3 font-semibold">Start your intake</p>
              <p className="text-sm text-slate mt-0.5">5 minutes, reviewed by a licensed physician.</p>
            </Link>
            <Link href="/contact" className="rounded-2xl border border-line p-5 hover:border-blue/40 hover:bg-sky-2 transition-colors">
              <Icon name="chat" className="w-6 h-6 text-blue" />
              <p className="mt-3 font-semibold">Message your care team</p>
              <p className="text-sm text-slate mt-0.5">We reply 7 days a week.</p>
            </Link>
          </div>

          <form
            className="mt-8 pt-6 border-t border-line flex items-center justify-between gap-4"
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/" });
            }}
          >
            <p className="text-sm text-slate">Signed in with Google</p>
            <button type="submit" className="btn btn-outline btn-sm">
              Log out
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
