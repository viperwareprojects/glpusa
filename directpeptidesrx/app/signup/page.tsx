import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import AuthCard from "@/components/AuthCard";

export const metadata: Metadata = { title: "Sign up", description: "Create your DirectPeptidesRx account." };

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string; error?: string }> }) {
  const { callbackUrl, error } = await searchParams;
  const session = await auth();
  if (session?.user) redirect(callbackUrl?.startsWith("/") ? callbackUrl : "/account");
  return (
    <section className="hero-glow min-h-[80vh] flex items-center px-4 py-12 md:py-20">
      <AuthCard mode="signup" redirectTo={callbackUrl} error={error} />
    </section>
  );
}
