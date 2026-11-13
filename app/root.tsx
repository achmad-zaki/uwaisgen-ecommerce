import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  Link,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import { RootLayout } from "./components/layout/root-layout";
import { Button } from "./components/ui/button";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <RootLayout>
      <Outlet />
    </RootLayout>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Halaman Tidak Ditemukan";
  let details = "Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404 — Tidak Ditemukan" : "Terjadi Kesalahan";
    details =
      error.status === 404
        ? "Halaman yang Anda tuju tidak ditemukan."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    message = "Kesalahan Sistem";
    details = error.message;
    stack = error.stack;
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <main className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="max-w-md text-center">
          <span className="text-xs uppercase tracking-widest text-primary font-semibold mb-2 block font-sans">
            UWAISGEN BALI
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight mb-4">
            {message}
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-8">
            {details}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link to="/">Kembali ke Beranda</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/products">Jelajahi Koleksi</Link>
            </Button>
          </div>
          {stack && (
            <pre className="mt-8 text-left w-full p-4 overflow-x-auto text-xs bg-muted rounded-md border border-border">
              <code>{stack}</code>
            </pre>
          )}
        </div>
      </main>
    </div>
  );
}
