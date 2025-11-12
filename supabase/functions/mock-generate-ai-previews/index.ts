// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.

// Setup type definitions for built-in Supabase Runtime APIs
/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

console.log("Hello from Functions!")

Deno.serve(async (req) => {
  const { url } = await req.json()
  const data = [
    "https://dmwxpepuhcqpv.cloudfront.net/replicate-prediction-1bqye3d1xdrga0cfxd5t00vvs4-0.png",
    "https://dmwxpepuhcqpv.cloudfront.net/replicate-prediction-1bqye3d1xdrga0cfxd5t00vvs4-1.png",
    "https://dmwxpepuhcqpv.cloudfront.net/replicate-prediction-1bqye3d1xdrga0cfxd5t00vvs4-2.png",
    "https://dmwxpepuhcqpv.cloudfront.net/replicate-prediction-1bqye3d1xdrga0cfxd5t00vvs4-3.png",
    "https://dmwxpepuhcqpv.cloudfront.net/replicate-prediction-a6v0xg2g4srge0cfxd9bv9an54-0.png",
    "https://dmwxpepuhcqpv.cloudfront.net/replicate-prediction-a6v0xg2g4srge0cfxd9bv9an54-1.png",
    "https://dmwxpepuhcqpv.cloudfront.net/replicate-prediction-a6v0xg2g4srge0cfxd9bv9an54-2.png",
    "https://dmwxpepuhcqpv.cloudfront.net/replicate-prediction-a6v0xg2g4srge0cfxd9bv9an54-3.png",
    "https://dmwxpepuhcqpv.cloudfront.net/replicate-prediction-ahwye05tjnrg80cfxd8sgv89fr-0.png",
    "https://dmwxpepuhcqpv.cloudfront.net/replicate-prediction-ahwye05tjnrg80cfxd8sgv89fr-1.png",
    "https://dmwxpepuhcqpv.cloudfront.net/replicate-prediction-ahwye05tjnrg80cfxd8sgv89fr-2.png",
    "https://dmwxpepuhcqpv.cloudfront.net/replicate-prediction-ahwye05tjnrg80cfxd8sgv89fr-3.png",
    "https://dmwxpepuhcqpv.cloudfront.net/replicate-prediction-bw0krg781srgc0cfxd9a8arb9g-0.png",
    "https://dmwxpepuhcqpv.cloudfront.net/replicate-prediction-bw0krg781srgc0cfxd9a8arb9g-1.png",
    "https://dmwxpepuhcqpv.cloudfront.net/replicate-prediction-bw0krg781srgc0cfxd9a8arb9g-2.png",
    "https://dmwxpepuhcqpv.cloudfront.net/replicate-prediction-bw0krg781srgc0cfxd9a8arb9g-3.png",
  ].map((imageUrl: string) => { return {imagePrompt: "foobar", imageUrl: imageUrl}})
  

  return new Response(
    JSON.stringify(data),
    { headers: { "Content-Type": "application/json" } },
  )
})

/* To invoke locally:

  1. Run `supabase start` (see: https://supabase.com/docs/reference/cli/supabase-start)
  2. Make an HTTP request:

  curl -i --location --request POST 'http://127.0.0.1:54321/functions/v1/mock-generate-ai-previews' \
    --header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0' \
    --header 'Content-Type: application/json' \
    --data '{"name":"Functions"}'

*/
