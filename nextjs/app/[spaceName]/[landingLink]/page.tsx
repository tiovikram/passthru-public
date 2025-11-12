import { Metadata } from 'next';

import { FunctionsHttpError } from '@supabase/supabase-js';

import { createClient } from '@/utils/supabase/client';

import { Props } from './link-param-props';
import AnalyticsLogger from './analytics-logger';
import PromoPage from '@/components/ui/promo-page';

const PASSTHRU_DEFAULTS = {
  link_title: 'Passthru | AI Generated Social Media Previews',
  redirect_link: 'LINK NOT FOUND | A/B test and Generate Social Media Previews with AI',
  cardImage: 'https://static.passthru.ai/opengraph-image.png',
  asset: [
    {
      opengraphMetadata: {
        og_title: "Passthru.ai | A/B test and Generate Social Media Previews with AI",
        og_type: "website",
        og_url: `${process.env.NEXT_PUBLIC_SITE_URL}/not-found`,
        og_image: "https://static.passthru.ai/default-opengraph-image.png",
      },
      twitterCardMetadata: {
        twitter_card_type: "summary_large_image",
        twitter_title: "Passthru.ai | A/B test and Generate Social Media Previews with AI",
        description: "A/B test and Generate Social Media Previews with AI",
        twitter_image: "https://static.passthru.ai/default-opengraph-image.png",
      }
    }
  ]
}

export async function generateMetadata({ params }: Props) {
  const supabaseClient = createClient();
  const { data, error } = await supabaseClient.functions.invoke('get-link', {
    body: { spaceName: params.spaceName, landingLink: params.landingLink }
  });

  if (error instanceof FunctionsHttpError) {
    const errorMessage = await error.context.json();
  }

  const linkData = data.at(0) ? data[0] : PASSTHRU_DEFAULTS;
  const opengraphData = linkData.asset[0].opengraphMetadata;
  const twitterCardData = linkData.asset[0].twitterCardMetadata;

  const constructedMetadata: Metadata = {
    title: `passthru.ai: ${linkData.link_title}`,
    description: `Passthru link for ${linkData.redirect_link}`,
    applicationName: 'passthru.ai',
    referrer: 'origin-when-cross-origin',
    keywords: ['Social Media Previews', 'Link Shortener', 'OpenGraph'],
    formatDetection: {
      email: false,
      address: false,
      telephone: false
    },
    openGraph: {
      title: opengraphData.og_title,
      type: opengraphData.og_type,
      url: opengraphData.og_url,
      images: [
        {
          url: opengraphData.og_image,
          width: 1600,
          height: 832
        }
      ]
    },
    twitter: {
      card: twitterCardData.twitter_card_type,
      title: twitterCardData.twitter_title,
      description: twitterCardData.description,
      site: '@tiovikram',
      images: [twitterCardData.twitter_image]
    }
  };

  return constructedMetadata;
}

export default async function Page({ params }: Props) {
  if (params.spaceName === "promo") {
    return <PromoPage
      spaceName={params.spaceName}
      landingLink={params.landingLink}
    />
  } else {
    return (
      <AnalyticsLogger
        spaceName={params.spaceName}
        landingLink={params.landingLink}
      />
    );
  }
}
