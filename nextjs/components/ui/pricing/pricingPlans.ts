import { PlanType } from '@/models/plan';
import { Plan } from './Plan';

export const plans: Plan[] = [
  {
    name: 'Free',
    planType: PlanType.Free,
    price: 0.00,
    features: [
      'Generate AI previews for all social networks',
      'Choose from 4 generated images for each link',
      'Generate 1 link every 8 hours',
    ]
  },
  {
    name: 'Standard',
    planType: PlanType.Standard,
    price: 19.99,
    features: [
      'Generate unlimited previews for all social networks',
      'Choose from 16 generated images for each link',
      'Remove watermark from previews',
      'Upload your own custom image previews',
      'Get analytics and monitoring for each link'
    ]
  },
  {
    name: 'Pro',
    planType: PlanType.Pro,
    price: 39.99,
    features: [
      'Everything included in Standard and ...',
      'Automatically A/B test previews for each link',
      'Click to change previews',
      'Video previews',
      'Customize your Passthru.ai link text',
    ],
    promotionalMessage: 'Get 1 week free'
  },
];

const futurePlans: Plan[] = [
  {
    name: 'Premier',
    planType: PlanType.Premier,
    price: 69.99,
    features: [
      'Everything included in Pro and ...',
      'Access More AI models like Midjourney, DALL-E, etc.',
      'Remove passthru.ai watermark',
      'Add custom branding'
    ],
    promotionalMessage: 'Get 3 weeks free'
  },
  {
    name: 'Enterprise',
    planType: PlanType.Enterprise,
    price: 119.99,
    features: [
      'Everything included in Premier and ...',
      'Create teams and campaigns with many users',
      'Use custom domains',
      'Generate images with custom assets',
      'Localize your campaings and branding by region'
    ]
  }
];