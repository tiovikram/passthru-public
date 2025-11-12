import GeneratedImage from '@/models/generated-image';

export default async function screenshotSitePreview(
  url: string
): Promise<GeneratedImage> {
  return {
    imagePrompt: '',
    imageUrl:
      'https://dmwxpepuhcqpv.cloudfront.net/replicate-prediction-1bqye3d1xdrga0cfxd5t00vvs4-0.png'
  };
}
