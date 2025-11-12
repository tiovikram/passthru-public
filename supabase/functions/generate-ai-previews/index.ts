// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.

// Setup type definitions for built-in Supabase Runtime APIs
/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

import axios from "npm:axios";
import jsdom from "npm:jsdom";
import OpenAI from "npm:openai";
import { fal } from "npm:@fal-ai/client";

import type { HTMLElement } from "npm:@types/web";

import { GeneratedImage } from "../_shared/models/generated-image.ts";
import { FalImageGenerationResponse } from "../_shared/models/fal-image-generation-response.ts";

const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY");

const openAI = new OpenAI({
  apiKey: OPENAI_API_KEY,
});

Deno.serve(async (req) => {
  console.log("Request received");
  let time = 0;
  setInterval(() => { time += 1; console.log(time, "s") }, 1000)
  const { url }: { url: string } = await req.json()
  const response = await axios.get(url);
  if (response.status != 200) {
    const error = {
      error: `Unable to retrieve content at ${url}`
    };
    return new Response(JSON.stringify(error), { headers : { 'Content-Type': 'application/json' } });
  }
  const dom = new jsdom.JSDOM(response.data);
  const parsedContent = dom.window.document;
  const pageText: string[] = [];

  function recursePageElements(node: HTMLElement, depth: number, maxDepth: number) {
    if (!(node.nodeName == "SCRIPT" || node.nodeName == "NOSCRIPT") && node.children.length === 0) {
        pageText.push(node.textContent);
    }
    if (node.children.length === 0 || depth === maxDepth) {
      return;
    } else {
      for (const child of node.children) {
        recursePageElements(child, depth + 1, maxDepth);
      }
    }
  }

  recursePageElements(parsedContent.body, 0, 20);
  const pageTextContent = pageText.map(text => text.trim()).join(" ").replace("\t", "").replace("\n", "");

  const generateImagePromptResponse = await openAI.chat.completions.create({
    max_tokens: 77,
    messages: [
      {
        "role": "system",
        "content": "You are a helpful assistant.",
      },
      {
        "role": "user",
        "content": `Given the following content on a webpage, please generate a
prompt to be provided to an AI image generation model to generate an appealing
thumbnail image for the content that would lead human users of the internet to
want to view and learn more about the content. Express the prompt as concisely
as you can and in as simple vocabulary as you can. Be as creative, verbose and
descriptive about the description for the thumbnail image. Express important
elements in multiple sentences. Do not describe any text in the image.
Descriptions should not be abstract at all or use imagery but rather be as
concrete as possible. Descriptions should be no more than 600 characters. No
explanations or justifications need be included in the description. Do not use
metaphors, similes, or any other literary devices in the description. Only
describe elements of the image and their positions within the image. Minimize
the use of prepositions.\n\nWebpage Content:\n${pageTextContent}\nIGNORE ANY NUMBERS`,
      },
    ],
    model: "gpt-4o-mini",
    n: 4,
  });

  const pendingGenerateImageResponses: Promise<FalImageGenerationResponse>[] = [];

  for (const imagePrompt of generateImagePromptResponse.choices) {
    for (let _ = 0; _ < 4; _++) {
      pendingGenerateImageResponses.push(
        fal.subscribe("fal-ai/flux/schnell", {
            input: {
              prompt: `Realistic or semi-realistic. ${imagePrompt.message.content}`,
              image_size: {
                width: 1532,
                height: 800,
              },
              num_inference_steps: 4,
              num_images: 1,
            }
          }) as Promise<FalImageGenerationResponse>
      );
    }
  }

  const generateImageResponses: GeneratedImage[] = [];

  for (let i = 0; i < pendingGenerateImageResponses.length; i++) {
    const falImageGenerationResponse = await pendingGenerateImageResponses[i];
    generateImageResponses.push({
      imagePrompt: falImageGenerationResponse.data.prompt,
      imageUrl: falImageGenerationResponse.data.images[0].url,
    });
  }

  console.log(generateImageResponses.map((image) => image.imageUrl));
  return new Response(JSON.stringify(generateImageResponses), { headers: { 'Content-Type': 'application/json' } });
});

/* To invoke locally:

  1. Run `supabase start` (see: https://supabase.com/docs/reference/cli/supabase-start)
  2. Make an HTTP request:

  curl -i --location --request POST 'http://127.0.0.1:54321/functions/v1/generate-ai-previews' \
    --header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0' \
    --header 'Content-Type: application/json' \
    --data '{"name":"Functions"}'

*/