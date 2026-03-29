// FILE: app/layout.jsx
import { ThemeProvider } from 'next-themes';
import './globals.css';

export const metadata = {
  title: 'K. Rajan Properties',
  description: 'South Indian Real Estate — Trusted properties in Hyderabad, Chennai & beyond',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=DM+Sans:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-surface dark:bg-sand-dark text-ink dark:text-ink-dark transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
