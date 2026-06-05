import type { Metadata } from 'next'
import { Crimson_Text, Inter, Space_Mono, Playfair_Display, Lora } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import ClickSpark from '@/components/ClickSpark'
import './globals.css'

const crimsonText = Crimson_Text({ 
  subsets: ['latin'],
  weight: ['400', '600', '700']
});
const inter = Inter({ subsets: ['latin'] });
const spaceMono = Space_Mono({ 
  subsets: ['latin'],
  weight: ['400', '700']
});
const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900']
});
const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700']
});

export const metadata: Metadata = {
  title: '7pixels | Web Design & Development for Businesses & Artists',
  description: 'We create beautiful, high-performance websites for businesses and artists. Build your online presence with pixel-perfect design and seamless functionality.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-72mg-cream scroll-smooth">
      <body className={`${inter.className} antialiased text-72mg-navy`}>
        <ClickSpark sparkColor="#1A3D5C">
          {children}
        </ClickSpark>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
