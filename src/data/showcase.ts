export interface ShowcaseImage {
  id: string
  title: string
  src: string
  prompt: string
  negativePrompt: string
  style: string
  model: string
  ratio: string
  width: number
  height: number
  seed: number
  credits: number
  createdAt: string
  curator: string
  palette: string[]
}

const photo = (id: string, width: number, height: number): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&h=${height}&q=80`

export const showcaseImages: ShowcaseImage[] = [
  {
    id: 'nocturne',
    title: 'Nocturne, Study 01',
    src: photo('1475924156734-496f6cac6ec1', 896, 1120),
    prompt:
      'A rocky coastline at dusk, long exposure, amber horizon, atmospheric haze, cinematic 35mm film photograph, quiet atmosphere',
    negativePrompt: 'text, watermark, oversaturated, plastic skin, extra limbs',
    style: 'Cinematic',
    model: 'Premium',
    ratio: '4:5',
    width: 896,
    height: 1120,
    seed: 481209,
    credits: 4,
    createdAt: '2026-11-28T18:42:00Z',
    curator: 'ImagineAI',
    palette: ['#1A1712', '#6B4E2E', '#C99A4E'],
  },
  {
    id: 'window-light',
    title: 'Soft Light',
    src: photo('1524504388940-b1c1722653e1', 896, 1120),
    prompt:
      'Editorial studio portrait of a woman with long hair, soft directional light, grey seamless background, analog film photograph, quiet expression',
    negativePrompt: 'text, watermark, harsh flash, plastic skin',
    style: 'Analog',
    model: 'Standard',
    ratio: '4:5',
    width: 896,
    height: 1120,
    seed: 193042,
    credits: 2,
    createdAt: '2026-11-27T09:18:00Z',
    curator: 'ImagineAI',
    palette: ['#2A2119', '#8A6B4E', '#E3C9A8'],
  },
  {
    id: 'linen-still-life',
    title: 'Still Life in Linen',
    src: photo('1610701596007-11502861dcfa', 896, 1120),
    prompt:
      'Still life of handmade ceramic cups on a warm linen table, soft directional daylight, quiet shadows, editorial product photography, warm neutral palette',
    negativePrompt: 'text, watermark, clutter, harsh reflections',
    style: 'Editorial',
    model: 'Standard',
    ratio: '4:5',
    width: 896,
    height: 1120,
    seed: 771204,
    credits: 2,
    createdAt: '2026-11-26T14:05:00Z',
    curator: 'ImagineAI',
    palette: ['#211D18', '#7D6A54', '#D8C6AE'],
  },
  {
    id: 'rain-city',
    title: 'Rain City',
    src: photo('1519501025264-65ba15a82390', 1200, 675),
    prompt:
      'A rain-soaked city street at night, neon reflections on wet asphalt, a solitary figure, cinematic wide shot, amber and teal, 35mm film grain',
    negativePrompt: 'text, watermark, daytime, cartoon',
    style: 'Cinematic',
    model: 'Premium',
    ratio: '16:9',
    width: 1024,
    height: 576,
    seed: 330871,
    credits: 4,
    createdAt: '2026-11-25T22:31:00Z',
    curator: 'ImagineAI',
    palette: ['#0E1418', '#1F4A4A', '#C99A4E'],
  },
  {
    id: 'ink-study',
    title: 'Ink Study',
    src: photo('1541701494587-cb58502866ab', 900, 900),
    prompt:
      'Coral and indigo ink dispersing through dark water, macro photography, elegant tendrils, high contrast, fine art print',
    negativePrompt: 'text, watermark, figurative, sharp edges',
    style: 'Abstract',
    model: 'Standard',
    ratio: '1:1',
    width: 1024,
    height: 1024,
    seed: 650118,
    credits: 2,
    createdAt: '2026-11-24T11:47:00Z',
    curator: 'ImagineAI',
    palette: ['#0B0B0C', '#4A3A26', '#D8B06E'],
  },
  {
    id: 'winter-fox',
    title: 'Winter Fox',
    src: photo('1470093851219-69951fcbb533', 896, 1120),
    prompt:
      'An Arctic fox resting in fresh snow at first light, wildlife photography, soft cold light, shallow depth of field, serene',
    negativePrompt: 'text, watermark, blood, people',
    style: 'Natural',
    model: 'Standard',
    ratio: '4:5',
    width: 896,
    height: 1120,
    seed: 902344,
    credits: 2,
    createdAt: '2026-11-23T07:12:00Z',
    curator: 'ImagineAI',
    palette: ['#1A1C1E', '#7C5A44', '#E6D8CC'],
  },
  {
    id: 'concrete-curve',
    title: 'Concrete Curve',
    src: photo('1487958449943-2429e8be8625', 1200, 800),
    prompt:
      'Minimalist white concrete architecture, hard afternoon sunlight, deep geometric shadows, editorial architectural photography, wide angle',
    negativePrompt: 'text, watermark, people, clutter',
    style: 'Architectural',
    model: 'Standard',
    ratio: '3:2',
    width: 1024,
    height: 683,
    seed: 448902,
    credits: 2,
    createdAt: '2026-11-22T16:20:00Z',
    curator: 'ImagineAI',
    palette: ['#1C1D1F', '#6E6C66', '#C9C2B6'],
  },
  {
    id: 'amber-motion',
    title: 'Amber Motion',
    src: photo('1547153760-18fc86324498', 896, 1120),
    prompt:
      'A dancer in motion in a flowing amber dress, dark studio background, long exposure, elegant movement, fine art photography',
    negativePrompt: 'text, watermark, frozen pose, harsh flash',
    style: 'Fine Art',
    model: 'Premium',
    ratio: '4:5',
    width: 896,
    height: 1120,
    seed: 881023,
    credits: 4,
    createdAt: '2026-11-21T20:14:00Z',
    curator: 'ImagineAI',
    palette: ['#100D0A', '#6B4A28', '#D8A85E'],
  },
  {
    id: 'midnight-ramen',
    title: 'Midnight Ramen',
    src: photo('1569718212165-3a8278d5f624', 900, 900),
    prompt:
      'A bowl of ramen on a dark wooden table, steam rising, soft side light, moody food photography, shallow depth of field',
    negativePrompt: 'text, watermark, plastic food, oversaturated',
    style: 'Editorial',
    model: 'Standard',
    ratio: '1:1',
    width: 1024,
    height: 1024,
    seed: 512700,
    credits: 2,
    createdAt: '2026-11-20T23:08:00Z',
    curator: 'ImagineAI',
    palette: ['#17110C', '#6E4A2A', '#D8A85E'],
  },
  {
    id: 'desert-runner',
    title: 'Desert Runner',
    src: photo('1469854523086-cc02fe5d8800', 1200, 675),
    prompt:
      'A vintage van on an empty desert road at sunset, warm dust, long shadows, americana, cinematic wide shot, film grain',
    negativePrompt: 'text, watermark, modern cars, people',
    style: 'Cinematic',
    model: 'Standard',
    ratio: '16:9',
    width: 1024,
    height: 576,
    seed: 740219,
    credits: 2,
    createdAt: '2026-11-18T17:36:00Z',
    curator: 'ImagineAI',
    palette: ['#1C140E', '#7A5232', '#E0B070'],
  },
  {
    id: 'above-the-clouds',
    title: 'Above the Clouds',
    src: photo('1486870591958-9b9d0d1dda99', 1200, 800),
    prompt:
      'A mountain peak rising above a sea of clouds at dawn, painterly light, muted warm palette, wide landscape composition',
    negativePrompt: 'text, watermark, dark, horror',
    style: 'Fantasy',
    model: 'Premium',
    ratio: '3:2',
    width: 1024,
    height: 683,
    seed: 309876,
    credits: 4,
    createdAt: '2026-11-17T10:02:00Z',
    curator: 'ImagineAI',
    palette: ['#1A1A1C', '#6C6A62', '#D8C8B0'],
  },
  {
    id: 'forest-light',
    title: 'Forest Light',
    src: photo('1441974231531-c6227db76b6e', 896, 1120),
    prompt:
      'Sunlight through a quiet forest, morning haze, tall trees, muted green and amber palette, documentary landscape photography',
    negativePrompt: 'text, watermark, people, oversaturated',
    style: 'Natural',
    model: 'Standard',
    ratio: '4:5',
    width: 896,
    height: 1120,
    seed: 221408,
    credits: 2,
    createdAt: '2026-11-16T06:40:00Z',
    curator: 'ImagineAI',
    palette: ['#141A12', '#4E5A3A', '#C9B98E'],
  },
]

export const featuredImages = showcaseImages.slice(0, 8)

export function getShowcaseImage(id: string): ShowcaseImage | undefined {
  return showcaseImages.find((image) => image.id === id)
}
