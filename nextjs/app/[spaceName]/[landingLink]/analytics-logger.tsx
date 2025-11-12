'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import getRedirectUrl from '@/server/get-redirect-url';

export default function AnalyticsLogger({
  spaceName,
  landingLink
}: {
  spaceName: string;
  landingLink: string;
}) {
  const router = useRouter();

  useEffect(() => {
    let analyticsLogged = false;
    if (!analyticsLogged) {
      fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/analytics/log-analytics`, {
        method: "POST",
        headers: {
          'Content-Type': "application/json",
          'User-Agent': navigator.userAgent,
        },
        body: JSON.stringify({
          spaceName,
          landingLink
        }),
      });
      analyticsLogged = true;
    }
    getRedirectUrl(spaceName, landingLink, {}).then(
      (redirectUrl: string) => router.push(redirectUrl),
      () => router.push('/not-found')
    ); 
    return () => { };
  }, [ ]);

  return <></>;
}