import type { Metadata } from 'next';
import { Onest } from 'next/font/google';
import '@/styles/base.css';

const onest = Onest({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Laniameda | AI Native Creative Agency',
  description:
    'AI native creative studio. We stay on the frontier of AI revolution and actually care about art.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={onest.className}>{children}</body>
    </html>
  );
}
