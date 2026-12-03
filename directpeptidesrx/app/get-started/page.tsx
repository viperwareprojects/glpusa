import type { Metadata } from "next";
import { Suspense } from "react";
import Intake from "./Intake";
import { Container } from "@/components/Section";

export const metadata: Metadata = { title: "Get started", description: "Start your DirectPeptidesRx intake." };

export default function GetStarted() {
  return (
    <section className="hero-glow min-h-[80vh]">
      <Container className="pt-10 md:pt-14 pb-20">
        <Suspense fallback={null}>
          <Intake />
        </Suspense>
      </Container>
    </section>
  );
}
