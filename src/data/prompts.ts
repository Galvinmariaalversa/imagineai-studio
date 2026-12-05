export interface PromptTemplate {
  id: string
  title: string
  category: string
  prompt: string
  negativePrompt: string
  style: string
  ratio: string
  note: string
  image: string
}

const photo = (id: string, width = 900, height = 900): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&h=${height}&q=80`

export const promptCategories = [
  'All',
  'Portrait',
  'Product',
  'Landscape',
  'Architecture',
  'Abstract',
  'Film',
] as const

export const promptTemplates: PromptTemplate[] = [
  {
    id: 'afternoon-portrait',
    title: 'Afternoon portrait',
    category: 'Portrait',
    prompt:
      'Editorial portrait of a woman in warm afternoon light, soft window shadows, natural skin texture, 85mm lens, shallow depth of field, analog film grain',
    negativePrompt: 'text, watermark, harsh flash, plastic skin, extra limbs',
    style: 'Analog',
    ratio: '4:5',
    note: 'The window does the lighting. Keep the subject close to the glass and let the room fall away.',
    image: photo('1508214751196-bcfd4ca60f91', 800, 1000),
  },
  {
    id: 'product-linen',
    title: 'Product on linen',
    category: 'Product',
    prompt:
      'Handmade ceramic cups on a warm linen table, soft directional daylight, long quiet shadows, editorial product photography, warm neutral palette, medium format detail',
    negativePrompt: 'text, watermark, clutter, harsh reflections, plastic texture',
    style: 'Editorial',
    ratio: '1:1',
    note: 'One object, one light source, one shadow. The negative space is part of the product.',
    image: photo('1610701596007-11502861dcfa', 900, 900),
  },
  {
    id: 'fog-pines',
    title: 'Fog in the pines',
    category: 'Landscape',
    prompt:
      'A pine forest disappearing into morning fog, soft layered depth, muted green and warm grey palette, quiet atmosphere, medium format landscape photography',
    negativePrompt: 'text, watermark, oversaturated, tropical, people',
    style: 'Natural',
    ratio: '3:2',
    note: 'Fog flattens distance. Use layered ridgelines and let the nearest trees hold the frame.',
    image: photo('1470071459604-3b5ec3a7fe05', 1200, 800),
  },
  {
    id: 'concrete-geometry',
    title: 'Concrete geometry',
    category: 'Architecture',
    prompt:
      'Minimalist concrete architecture, hard afternoon sunlight, deep geometric shadows, editorial architectural photography, warm grey palette, wide angle',
    negativePrompt: 'text, watermark, people, furniture, clutter',
    style: 'Architectural',
    ratio: '3:2',
    note: 'Architecture prompts work best when you name the light and the shadow, not just the building.',
    image: photo('1511818966892-d7d671e672a2', 1200, 800),
  },
  {
    id: 'rose-gold-ink',
    title: 'Rose and gold ink',
    category: 'Abstract',
    prompt:
      'Rose gold and blush ink swirling through water, macro photography, elegant ribbons, high contrast, fine art print, soft dark background',
    negativePrompt: 'text, watermark, figurative, sharp edges, noise',
    style: 'Fine Art',
    ratio: '1:1',
    note: 'Macro abstracts benefit from a restrained palette. Resist adding a third hue.',
    image: photo('1557672172-298e090bd0f1', 900, 900),
  },
  {
    id: 'night-crossing',
    title: 'Night crossing',
    category: 'Film',
    prompt:
      'A rain-soaked city street at night, neon reflections on wet asphalt, a solitary figure crossing, cinematic wide shot, teal and amber, 35mm film grain',
    negativePrompt: 'text, watermark, daytime, cartoon, crowd',
    style: 'Cinematic',
    ratio: '16:9',
    note: 'Wet ground doubles the light. Keep the figure small and let the street carry the story.',
    image: photo('1514565131-fce0801e5785', 1200, 675),
  },
  {
    id: 'empty-road',
    title: 'Empty road',
    category: 'Film',
    prompt:
      'An empty desert road at sunset, warm dust, long shadows, americana, cinematic wide shot, film grain, quiet isolation',
    negativePrompt: 'text, watermark, modern cars, people, city',
    style: 'Cinematic',
    ratio: '16:9',
    note: 'Place the horizon low and leave room for the road to exit the frame.',
    image: photo('1500534314209-a25ddb2bd429', 1200, 675),
  },
  {
    id: 'golden-hour',
    title: 'Golden hour',
    category: 'Portrait',
    prompt:
      'Editorial portrait in golden hour light, warm rim light on the shoulders, calm expression, shallow depth of field, natural grain, quiet background',
    negativePrompt: 'text, watermark, harsh flash, extra limbs, plastic skin',
    style: 'Natural',
    ratio: '4:5',
    note: 'Turn the subject slightly away from the sun. The rim light does more than a direct flash.',
    image: photo('1544005313-94ddf0286df2', 800, 1000),
  },
  {
    id: 'first-light',
    title: 'First light',
    category: 'Landscape',
    prompt:
      'A still alpine lake at first light, pink sky reflected in the water, painterly atmosphere, muted warm palette, wide landscape composition',
    negativePrompt: 'text, watermark, dark, horror, people',
    style: 'Fantasy',
    ratio: '3:2',
    note: 'Scale is the trick: keep one small element on the shore to show how large the lake is.',
    image: photo('1506744038136-46273834b3fb', 1200, 800),
  },
]
