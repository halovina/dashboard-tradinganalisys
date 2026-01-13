import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IDX Trade Dashboard",
  description: "Advanced Stock Technical & Fundamental Analysis for IDX",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <nav style={{
          padding: '1.5rem 0',
          borderBottom: '1px solid var(--border-color)',
          backgroundColor: 'rgba(10, 14, 20, 0.8)',
          backdropFilter: 'blur(10px)',
          position: 'sticky',
          top: 0,
          zIndex: 100
        }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <div style={{
                width: '32px',
                height: '32px',
                background: 'linear-gradient(45deg, var(--accent-blue), #bc8cff)',
                borderRadius: '8px'
              }}></div>
              <h1 style={{ fontSize: '1.25rem', fontWeight: '700', letterSpacing: '-0.02em' }}>
                IDX<span style={{ color: 'var(--accent-blue)' }}>Trade</span>
              </h1>
            </div>
            <div style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <a href="/">Dashboard</a>
              <a href="#">Watchlist</a>
              <a href="#">Portofolio</a>
            </div>
          </div>
        </nav>
        <main className="container" style={{ padding: '2rem 2rem 4rem 2rem' }}>
          {children}
        </main>
      </body>
    </html >
  );
}
