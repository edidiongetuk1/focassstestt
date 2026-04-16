import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FOCOSA Admin Panel',
  description: 'Faculty of Computing Students Association - Admin Dashboard',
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
