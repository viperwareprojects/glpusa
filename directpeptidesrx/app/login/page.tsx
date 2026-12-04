import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import AuthCard from "@/components/AuthCard";

export const metadata: Metadata = { title: "Log in", description: "Log in to your DirectPeptidesRx account." };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string; error?: string }> }) {
  const { callbackUrl, error } = await searchParams;
  const session = await auth();
  if (session?.user) redirect(callbackUrl?.startsWith("/") ? callbackUrl : "/account");
  return (
    <section className="hero-glow min-h-[80vh] flex items-center px-4 py-12 md:py-20">
      <AuthCard mode="login" redirectTo={callbackUrl} error={error} />
    </section>
  );
}
