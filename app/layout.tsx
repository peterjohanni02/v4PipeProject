import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "v4 Pipe Project",
  description: "Scaffolded Next.js application for inventory, projects, and retail",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <h1>v4 Pipe Project</h1>
          <nav>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/inventory">Inventory</Link>
              </li>
              <li>
                <Link href="/projects">Projects</Link>
              </li>
              <li>
                <Link href="/retail">Retail</Link>
              </li>
            </ul>
          </nav>
        </header>
        <main className="content">{children}</main>
        <footer className="site-footer">
          <small>&copy; {new Date().getFullYear()} v4 Pipe Project</small>
        </footer>
      </body>
    </html>
  );
}
