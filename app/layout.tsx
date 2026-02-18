import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Local Gem Finder',
  description: 'Encuentra lugares únicos con pocas reseñas y rating alto.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
