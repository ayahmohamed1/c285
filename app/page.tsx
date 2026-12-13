import type { Metadata } from 'next'
import giftData from '@/lib/giftData'
import GiftClient from '@/components/GiftClient'

export const metadata: Metadata = {
  metadataBase: new URL('https://happybirthdaayy.vercel.app/'),
  title: 'Happy Birthday ! 🎂',
  description: 'A special birthday message for you 🤍',
  openGraph: {
    title: 'Happy Birthday ! 🎂',
    description: 'A special birthday message for you 🤍',
    url: 'https://happybirthdaayy.vercel.app',
    siteName: 'Birthday Gift',
    type: 'website',
    images: [
      {
        url: 'https://happybirthdaayy.vercel.app/images/og-cat.jpg',
        secureUrl: 'https://happybirthdaayy.vercel.app/images/og-cat.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Happy Birthday Ahmed Cat 🐱🎂',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Happy Birthday ! 🎂',
    description: 'A special birthday message for you 🤍',
    images: ['https://happybirthdaayy.vercel.app/images/og-cat.jpg'],
  },
}

export default function Home() {
  const data = giftData.ahmed || giftData.amir
  return <GiftClient data={data} />
}