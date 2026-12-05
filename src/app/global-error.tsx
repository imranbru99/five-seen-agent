"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Georgia, serif", background: "#f7fbff", color: "#1a2740" }}>
        <main id="main" style={{ maxWidth: 640, margin: "0 auto", padding: "3rem 1.2rem" }}>
          <p style={{ letterSpacing: "0.14em", textTransform: "uppercase" }}>Five Seen</p>
          <h1>The desk could not start</h1>
          <p>The app failed before the page could draw. Your saved lists are unchanged.</p>
          <button
            type="button"
            onClick={() => reset()}
            style={{ borderRadius: 999, padding: "0.55rem 1rem", background: "#2f5f93", color: "#f7fbff", border: 0 }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
