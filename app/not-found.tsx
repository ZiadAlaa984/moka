// app/not-found.tsx
export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr">
      <body style={{ margin: 0 }}>
        <section
          style={{
            display: "flex",
            minHeight: "100vh",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "1rem",
            fontFamily: "sans-serif",
          }}
        >
          <p style={{ fontSize: "0.875rem", letterSpacing: "0.05em", color: "#888" }}>
            404
          </p>
          <h1 style={{ marginTop: "0.75rem", fontSize: "1.875rem", fontWeight: 500 }}>
            Page not found
          </h1>
          <p style={{ marginTop: "1rem", color: "#666" }}>
            The page you&apos;re looking for doesn&apos;t exist.
          </p>
          <a
            href="/"
            style={{
              marginTop: "2rem",
              borderRadius: "9999px",
              padding: "0.75rem 1.5rem",
              backgroundColor: "#111",
              color: "#fff",
              textDecoration: "none",
            }}
          >
            Back to home
          </a>
        </section>
      </body>
    </html>
  );
}