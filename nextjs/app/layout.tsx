import { Metadata } from 'next';
import { PropsWithChildren } from 'react';
import { getURL } from '@/utils/helpers';
import 'styles/main.css';
import { PHProvider } from './providers';
import dynamic from 'next/dynamic';

const PostHogPageView = dynamic(() => import('./PostHogPageView'), {
  ssr: false
});

const meta = {
  title: 'Passthru | AI Generated Social Media Previews',
  description: 'A/B test and Generate Social Media Previews with AI',
  cardImage: 'https://static.passthru.ai/opengraph-image.png',
  robots: 'follow, index',
  favicon: 'favicon.ico',
  url: getURL()
};

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: meta.title,
    description: meta.description,
    referrer: 'origin-when-cross-origin',
    keywords: ['passthru.ai', 'Social Media Previews', 'A/B Testing', 'AI-Generated Images', 'Facebook', 'Twitter'],
    authors: [{ name: 'passthru.ai', url: 'https://passthru.ai/' }],
    creator: 'passthru.ai',
    publisher: 'passthru.ai',
    robots: meta.robots,
    icons: { icon: meta.favicon },
    metadataBase: new URL(meta.url),
    openGraph: {
      url: meta.url,
      title: meta.title,
      description: meta.description,
      images: [meta.cardImage],
      type: 'website',
      siteName: meta.title
    },
    twitter: {
      card: 'summary_large_image',
      site: '@Passthru',
      creator: '@Passthru',
      title: meta.title,
      description: meta.description,
      images: [meta.cardImage]
    }
  };
}

export default async function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <PHProvider>
        <body className="bg-white loading">
          <PostHogPageView />
          {children}
        </body>
      </PHProvider>
    </html>
  );
}
