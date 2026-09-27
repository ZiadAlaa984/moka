// app/not-found.tsx  (root fallback — NO locale context available here)
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <div style={{ padding: "4rem", textAlign: "center" }}>
          <h1>404 — Page not found</h1>
        </div>
      </body>
    </html>
  );
}