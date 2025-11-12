'use server';

import SupabaseClientSingleton from './supabase-client-singleton';

export default async function generateAIPreviews(
  url: string,
  numImages: number
) {
  const client = SupabaseClientSingleton.getSupabaseClient();

  console.log(process.env.ENVIRONMENT!);

  const { data, error } = await client.functions.invoke(
    process.env.ENVIRONMENT! === "production"
      ? 'generate-ai-previews'
      : 'mock-generate-ai-previews',
    { body: { url, numImages } }
  );
  console.log(data);
  console.log(error);
  return data;
}
