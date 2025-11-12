'use server';

import { createClient } from '@/utils/supabase/server';
import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';
import { getErrorRedirect } from '@/utils/helpers';

export async function GET(request: NextRequest) {
  // The `/auth/callback` route is required for the server-side auth flow implemented
  // by the `@supabase/ssr` package. It exchanges an auth code for the user's session.
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');

  if (code) {
    const supabase = createClient();

    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      return NextResponse.redirect(
        getErrorRedirect(
          `${process.env.NEXT_PUBLIC_SITE_URL!}/user/login`,
          error.name,
          "Sorry, we weren't able to log you in. Please try again."
        )
      );
    }

    const getUserResponse = await supabase.auth.getUser();
    if (getUserResponse.error || !getUserResponse.data) {
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_SITE_URL}/user/login?error=UserNotFound`
      );
    } 

    /*
    const getUserPlanResponse =
      await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/user/get-user-plan/${getUserResponse.data.user.id}`);

    if (getUserPlanResponse.status !== 200) {
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_SITE_URL}/user/plan-required`
      );
    }
    */

    const getUserIdentitiesResponse = await supabase.auth.getUserIdentities();
    const identityData = getUserIdentitiesResponse.data?.identities.filter((identity) => identity.provider === "twitter")[0].identity_data;
    if (identityData?.user_name) {
      supabase.functions.invoke('sign-up-user', {
        body: {
          userId: getUserResponse.data.user.id,
          twitterHandle: identityData.user_name,
        }
      });
    }
  } else {
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_SITE_URL}/user/login?error=CodeExchange`
    );
  }

  // URL to redirect to after sign in process completes
  return NextResponse.redirect(
    `${process.env.NEXT_PUBLIC_SITE_URL!}/dashboard/links`
  );
}
