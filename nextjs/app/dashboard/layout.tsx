"use server"

import { redirect } from "next/navigation";

import DashboardMenuBar from "@/components/ui/dashboard-menu-bar";

import { createClient } from "@/utils/supabase/server";
import { Metadata } from "next";
import { getURL } from "@/utils/helpers";

const dashboardMetadata = {
  title: 'Passthru | Dashboard',
  description: 'A/B test and Generate Social Media Previews with AI',
  cardImage: 'https://static.passthru.ai/opengraph-image.png',
  robots: 'noindex',
  favicon: 'favicon.ico',
  url: getURL(),
};

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: dashboardMetadata.title,
    description: dashboardMetadata.description,
    referrer: 'origin-when-cross-origin',
    keywords: ['passthru.ai', 'Social Media Previews', 'A/B Testing', 'AI-Generated Images', 'Facebook', 'Twitter'],
    authors: [{ name: 'passthru.ai', url: 'https://passthru.ai/' }],
    creator: 'passthru.ai',
    publisher: 'passthru.ai',
    robots: dashboardMetadata.robots,
    icons: { icon: dashboardMetadata.favicon },
    metadataBase: new URL(dashboardMetadata.url),
    openGraph: {
      url: dashboardMetadata.url,
      title: dashboardMetadata.title,
      description: dashboardMetadata.description,
      images: [ dashboardMetadata.cardImage ],
      type: 'website',
      siteName: dashboardMetadata.title,
    },
    twitter: {
      card: 'summary_large_image',
      site: '@Passthru',
      creator: '@Passthru',
      title: dashboardMetadata.title,
      description: dashboardMetadata.title,
      images: [ dashboardMetadata.cardImage ],
    },
  }
}

export default async function DashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();

  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) {
    return redirect("/");
  }

  return (
    <DashboardMenuBar
      children={children}
    ></DashboardMenuBar>
  );
}