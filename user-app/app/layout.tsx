import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FOCOSA — Faculty of Computing Students Association',
  description: 'Connect with fellow computing students. Resources, events, marketplace.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
