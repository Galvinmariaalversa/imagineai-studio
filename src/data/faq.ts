export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface FaqCategory {
  id: string
  title: string
  description: string
  items: FaqItem[]
}

export const faqCategories: FaqCategory[] = [
  {
    id: 'getting-started',
    title: 'Getting started',
    description: 'Your first generations in ImagineAI.',
    items: [
      {
        id: 'what-is-imagineai',
        question: 'What is ImagineAI?',
        answer:
          'ImagineAI is a commercial text-to-image platform built for creative control. Write a prompt, select a diffusion model like Imagine Flux 1.1 or Photoreal v4, tune steps and guidance, and generate high-resolution assets in seconds.',
      },
      {
        id: 'free-credits',
        question: 'How do the free credits work?',
        answer:
          'Every workspace starts with 10 free credits per month. SDXL Lightning costs 1 credit at 1024px and Imagine Flux 1.1 costs 2 credits, so you can test multiple prompts and models without adding a card.',
      },
      {
        id: 'first-prompt',
        question: 'What makes a good first prompt?',
        answer:
          'Specify the subject, lighting, lens, and composition. For example: “A ceramic vase on linen, soft window light, 35mm lens, editorial photography.” You can also click Enhance in the studio to expand short prompts automatically.',
      },
    ],
  },
  {
    id: 'generating',
    title: 'Models & parameters',
    description: 'Prompts, inference steps, guidance scale, and seeds.',
    items: [
      {
        id: 'how-long',
        question: 'How fast is image generation?',
        answer:
          'SDXL Lightning completes in ~1.4 seconds, while Imagine Flux 1.1 and Photoreal v4 take 3–5 seconds depending on batch size and inference steps.',
      },
      {
        id: 'negative-prompt',
        question: 'How do Inference Steps, CFG, and Seeds work?',
        answer:
          'Inference steps (12–50) control denoising refinement. Guidance Scale (CFG 1.0–15.0) controls how strictly the model follows your prompt. Locking a Seed lets you reproduce an exact composition while tweaking details.',
      },
      {
        id: 'failed-generation',
        question: 'What happens if a generation fails?',
        answer:
          'Credits are automatically refunded to your workspace balance if a GPU job is interrupted. Your prompt, negative prompt, and diffusion settings remain intact so you can retry immediately.',
      },
      {
        id: 'styles',
        question: 'How do style presets work?',
        answer:
          'Style presets append curated lighting, lens, and texture descriptors to your prompt and apply matching negative constraints—with full transparency before you generate.',
      },
    ],
  },
  {
    id: 'credits-billing',
    title: 'Credits and billing',
    description: 'Credit pricing, upgrades, and invoicing.',
    items: [
      {
        id: 'what-is-credit',
        question: 'How are credits calculated?',
        answer:
          'Credit cost scales by model and resolution. At 1024px, SDXL Lightning costs 1 credit, Imagine Flux 1.1 costs 2 credits, and Photoreal v4 costs 4 credits. The exact total is always displayed on the Generate button.',
      },
      {
        id: 'credits-expire',
        question: 'Do credits expire?',
        answer:
          'Credits do not expire in the current plan. Your monthly grant is added at the start of each billing period and stays available until you use it.',
      },
      {
        id: 'cancel',
        question: 'Can I cancel at any time?',
        answer:
          'Yes. You can cancel at the end of your billing period. Your plan benefits remain until the period ends, and you keep access to images already generated.',
      },
      {
        id: 'gst',
        question: 'Are prices inclusive of tax?',
        answer:
          'Prices are shown in INR and are exclusive of applicable taxes. The final amount, including GST where applicable, is shown at checkout.',
      },
    ],
  },
  {
    id: 'account-privacy',
    title: 'Account and privacy',
    description: 'Ownership, storage, and control over your work.',
    items: [
      {
        id: 'who-owns',
        question: 'Do I get commercial rights to generated images?',
        answer:
          'Yes. Pro and Premium plans include full commercial usage rights for marketing, client work, and product assets. Free plan generations are licensed for personal and evaluation use.',
      },
      {
        id: 'private',
        question: 'Are my images public?',
        answer:
          'No. Images are private by default. Only you can open them from your gallery. The Explore page shows curated work, not your private generations.',
      },
      {
        id: 'delete',
        question: 'Can I delete an image?',
        answer:
          'Yes. Deleting an image removes it from your gallery and marks the stored file for deletion. Deleting an image does not refund credits already spent.',
      },
    ],
  },
]

export const popularQuestions = [
  'How do credits work?',
  'Why did my generation fail?',
  'How do I download an image?',
  'Can I cancel my plan?',
]
