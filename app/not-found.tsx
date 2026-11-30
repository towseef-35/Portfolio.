import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6">
      <div className="max-w-lg text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-display text-5xl tracking-[-0.04em] text-ink">This page is not on the site.</h1>
        <p className="mt-4 text-muted">The portfolio lives on the home page.</p>
        <Link className="btn btn-primary mt-8" href="/">
          Back home
        </Link>
      </div>
    </main>
  );
}
