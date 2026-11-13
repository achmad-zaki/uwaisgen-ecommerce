import * as React from "react";
import { AnnouncementBar } from "./announcement-bar";
import { Navbar } from "./navbar";
import { MobileBottomNav } from "./mobile-bottom-nav";
import { Footer } from "./footer";

interface RootLayoutProps {
  children: React.ReactNode;
}

export function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground selection:bg-primary-100 selection:text-primary-900">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1 pb-16 lg:pb-0">{children}</main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}

