"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#080B12", color: "#F5F7FA", fontFamily: "sans-serif" }}>
        <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem", textAlign: "center" }}>
          <div>
            <h1 style={{ fontSize: "2rem" }}>This page could not be loaded.</h1>
            <button
              type="button"
              onClick={() => reset()}
              style={{ marginTop: "1.5rem", padding: "0.8rem 1.2rem", borderRadius: "999px", border: 0 }}
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
