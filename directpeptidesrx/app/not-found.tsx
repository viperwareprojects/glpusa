import Link from "next/link";
import { Container } from "@/components/Section";

export default function NotFound() {
  return (
    <section className="hero-glow">
      <Container className="py-32 text-center">
        <p className="eyebrow mb-4">404</p>
        <h1 className="display text-4xl md:text-6xl">
          That page <em>doesn&apos;t exist.</em>
        </h1>
        <Link href="/" className="btn btn-primary mt-8">
          Back to home
        </Link>
      </Container>
    </section>
  );
}
