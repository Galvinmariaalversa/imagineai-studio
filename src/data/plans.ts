export interface Plan {
  id: string
  name: string
  pricePaise: number
  credits: number
  description: string
  features: string[]
  featured: boolean
  cta: string
}

export const plans: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    pricePaise: 0,
    credits: 10,
    description: 'Explore text-to-image generation with no card required.',
    features: [
      '10 credits every month',
      'SDXL Lightning & Flux 1.1 access',
      'Up to 1024 × 1024 resolution',
      '1 concurrent generation',
      '30-day private asset history',
    ],
    featured: false,
    cta: 'Start free',
  },
  {
    id: 'pro',
    name: 'Pro',
    pricePaise: 49900,
    credits: 200,
    description: 'Built for designers, creators, and weekly production.',
    features: [
      '200 credits every month',
      'All 4 models including Photoreal v4',
      'Up to 1024 × 1024 resolution',
      '2 concurrent batch generations',
      '365-day private asset history',
      'Commercial usage license & priority queue',
    ],
    featured: true,
    cta: 'Upgrade to Pro',
  },
  {
    id: 'premium',
    name: 'Premium',
    pricePaise: 129900,
    credits: 700,
    description: 'For creative teams and high-volume daily workflows.',
    features: [
      '700 credits every month',
      'All 4 models including Photoreal v4',
      'Up to 1024 × 1024 resolution',
      '4 concurrent batch generations',
      'Unlimited private asset history',
      'Commercial license & priority GPU cluster',
    ],
    featured: false,
    cta: 'Upgrade to Premium',
  },
]

export const planComparison = [
  { label: 'Monthly credits', free: '10', pro: '200', premium: '700' },
  { label: 'SDXL Lightning & Flux 1.1', free: 'Included', pro: 'Included', premium: 'Included' },
  { label: 'Photoreal v4 & Concept Diffusion', free: 'Limited', pro: 'Full access', premium: 'Full access' },
  { label: 'Maximum resolution', free: '1024 × 1024', pro: '1024 × 1024', premium: '1024 × 1024' },
  { label: 'Concurrent GPU jobs', free: '1', pro: '2', premium: '4' },
  { label: 'Asset retention', free: '30 days', pro: '365 days', premium: 'Unlimited' },
  { label: 'Commercial usage rights', free: 'Personal', pro: 'Commercial', premium: 'Commercial' },
  { label: 'Support', free: 'Standard email', pro: 'Priority support', premium: 'Dedicated support' },
] as const
