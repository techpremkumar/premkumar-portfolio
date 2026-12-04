import { ArrowLeft, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";

export const NotFoundPage = () => {
  useDocumentMeta({
    title: "Page not found — Premkumar V",
    description: "The page you were looking for does not exist.",
  });

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.06] blur-[120px]" aria-hidden="true" />
      <div className="shell relative text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-line text-accent">
          <Compass size={20} aria-hidden="true" />
        </span>
        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Error 404</p>
        <h1 className="mt-4 font-display text-display-lg font-semibold text-primary">
          This route doesn&apos;t resolve.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
          The page may have moved, or the link was mistyped. The projects and the rest of the story
          are still on the home page.
        </p>
        <Link to="/" className="btn-primary mt-8">
          <ArrowLeft size={15} aria-hidden="true" />
          Back to home
        </Link>
      </div>
    </section>
  );
};
