import type {Metadata} from 'next';
import { Inter, Space_Grotesk, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Mahanagar Rail Passenger Welfare Association (MRPWA)',
  description: 'Official community and welfare platform for Mahanagar Rail Passengers. Register as a member, participate in discussion forums, and improve our railway systems.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${playfairDisplay.variable}`}>
      <body suppressHydrationWarning className="font-sans antialiased text-white bg-[#001B3D]">
        {children}
      </body>
    </html>
  );
}
