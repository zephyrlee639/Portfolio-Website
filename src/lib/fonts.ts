import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import localFont from 'next/font/local';

// Editorial accent — italic only, used sparingly (one beat per screen).
// Self-hosted so the build never depends on a network fetch.
export const newsreader = localFont({
  src: [
    {
      path: '../../public/fonts/newsreader-latin-400-italic.woff2',
      weight: '400',
      style: 'italic',
    },
    {
      path: '../../public/fonts/newsreader-latin-500-italic.woff2',
      weight: '500',
      style: 'italic',
    },
  ],
  variable: '--font-newsreader',
  display: 'swap',
});

export const geistSans = GeistSans;
export const geistMono = GeistMono;

export const fontVariables = `${GeistSans.variable} ${GeistMono.variable} ${newsreader.variable}`;
