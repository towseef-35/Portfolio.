"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="grid min-h-[70vh] place-items-center px-6">
      <div className="max-w-lg text-center">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="mt-4 font-display text-4xl tracking-[-0.04em] text-ink">This view could not be loaded.</h1>
        <p className="mt-4 text-muted">You can try again, or return to the top of the page.</p>
        <button className="btn btn-primary mt-8" type="button" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </main>
  );
}
