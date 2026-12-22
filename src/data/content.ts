export interface StoryItem {
  id: string;
  title: string;
  moral: string;
  readTime: string;
  ageRange: string;
  image: string;
  imageAlt: string;
  fallbackBg: string;
  surfaceTint: string;
  summary: string;
  paragraphs: string[];
  moralLine: string;
}

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  topic: 'Animals' | 'Colors' | 'Space' | 'Counting';
  question: string;
  visualType?: 'stars' | 'paint-mix' | 'sun' | 'elephant' | 'rabbit';
  options: QuizOption[];
  correctOptionId: string;
  successMessage: string;
  retryTip: string;
}

export interface PaintColor {
  name: string;
  hex: string;
  borderHex?: string;
}

export type GuideTemplateId = 'blank' | 'sun-hills' | 'flower' | 'rocket';

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_bal_duniya_1797961349652.jpg',
  alt: 'Watercolor storybook scene of a sunny green meadow with a wooden bench, open storybook, wildflowers, butterflies, and a colorful kite in a blue sky',
};

export const STORIES: StoryItem[] = [
  {
    id: 'leaf-umbrella',
    title: 'The Leaf Umbrella',
    moral: 'Kindness',
    readTime: '2 min read',
    ageRange: 'Ages 4–8',
    image: '/src/assets/images/story_leaf_umbrella_1797961351516.jpg',
    imageAlt: 'A little brown sparrow holding a big mint green lotus leaf umbrella over a tiny ladybug and a smiling frog in gentle rain by a pond',
    fallbackBg: 'from-[#EDF7FD] via-[#ECF9F2] to-[#FEF9E6]',
    surfaceTint: 'bg-[#EDF7FD]',
    summary: 'When soft raindrops surprise a pond, a little sparrow shares one giant green leaf with two tiny friends.',
    paragraphs: [
      'One sunny morning by the blue pond, fluffy clouds drifted across the sky and began to drop gentle, sparkling rain.',
      'Chiku the sparrow found a big round lotus leaf and tucked himself safely underneath. It made the finest little umbrella in the whole garden.',
      'Soon, a tiny ladybug shivered on a pebble beside a small frog who was blinking in the drizzle. "Come stand right here!" chirped Chiku, tilting the wide leaf over both of them.',
      'Under the mint-green leaf, the three friends listened to the plink-plonk music of the rain and laughed until the warm sun peeked back out.',
    ],
    moralLine: 'A small act of kindness makes even a rainy day feel warm and bright.',
  },
  {
    id: 'tanu-golden-flower',
    title: "Tanu's Golden Flower",
    moral: 'Patience',
    readTime: '2 min read',
    ageRange: 'Ages 4–9',
    image: '/src/assets/images/story_patient_turtle_1797961351311.jpg',
    imageAlt: 'A smiling green turtle walking along a sunny garden path carrying a bright yellow marigold flower while a bunny waves from a wooden bridge',
    fallbackBg: 'from-[#FEF9E6] via-[#ECF9F2] to-[#EDF7FD]',
    surfaceTint: 'bg-[#FEF9E6]',
    summary: 'A cheerful little turtle takes slow, steady steps to bring a bright marigold flower across the garden.',
    paragraphs: [
      'Tanu the little turtle found a bright yellow marigold that had fallen near the meadow gate. She wanted to carry it safely to her friend Bunny by the wooden bridge.',
      'The path was bumpy with pebbles and winding roots. If Tanu tried to hurry, the flower might slide right off her shell.',
      'So Tanu smiled and took one slow, steady step at a time. Along the way, she noticed singing birds, tiny blue blossoms, and sunlight dancing on the stream.',
      'When she reached the bridge, Bunny clapped with delight. "Thank you, Tanu! You did not drop a single petal!"',
    ],
    moralLine: 'Steady steps and patience help us finish what matters most.',
  },
  {
    id: 'sharing-apple-tree',
    title: 'The Sharing Apple Tree',
    moral: 'Sharing',
    readTime: '2 min read',
    ageRange: 'Ages 5–10',
    image: '/src/assets/images/story_sharing_tree_1797961352000.jpg',
    imageAlt: 'A cute baby elephant gently lifting a fluffy orange squirrel with its trunk so they can share red apples from a sunny orchard tree',
    fallbackBg: 'from-[#ECF9F2] via-[#FEF9E6] to-[#EDF7FD]',
    surfaceTint: 'bg-[#ECF9F2]',
    summary: 'A baby elephant and a clever squirrel learn that the sweetest apples are the ones you pick together.',
    paragraphs: [
      'At the edge of the sunny orchard stood an apple tree full of shiny red fruit. Golu the baby elephant could reach the low branches, while Pip the squirrel could scamper up to the very top.',
      'One afternoon, the brightest apples hung right in the middle—too high for Golu to stretch alone, and too heavy for Pip to carry by himself.',
      'Golu gently curled his trunk like a cozy step. Up hopped Pip, plucked two juicy apples, and rolled them carefully down into Golu’s happy smile.',
      'Together under the leafy shade, they munched crisp apples and waved to the butterflies floating by.',
    ],
    moralLine: 'Helping each other turns a hard job into a joyful adventure.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-elephant',
    topic: 'Animals',
    question: 'Which gentle giant uses a long trunk to drink water and pick fruit?',
    visualType: 'elephant',
    options: [
      { id: 'a', label: 'Penguin' },
      { id: 'b', label: 'Elephant' },
      { id: 'c', label: 'Kitten' },
      { id: 'd', label: 'Goldfish' },
    ],
    correctOptionId: 'b',
    successMessage: 'Hooray! An elephant uses its amazing trunk like a hand and a straw.',
    retryTip: 'Think of the big animal with floppy ears and a very long nose.',
  },
  {
    id: 'q-colors',
    topic: 'Colors',
    question: 'When you mix blue paint and yellow paint together, which color appears?',
    visualType: 'paint-mix',
    options: [
      { id: 'a', label: 'Green' },
      { id: 'b', label: 'Pink' },
      { id: 'c', label: 'Brown' },
      { id: 'd', label: 'Gray' },
    ],
    correctOptionId: 'a',
    successMessage: 'Awesome! Blue and yellow blend together to make cheerful green.',
    retryTip: 'Try picturing bright blue sky mixed with warm yellow sunshine—just like grass!',
  },
  {
    id: 'q-space',
    topic: 'Space',
    question: 'Which bright star shines in our sky and keeps Earth warm during the day?',
    visualType: 'sun',
    options: [
      { id: 'a', label: 'The Moon' },
      { id: 'b', label: 'Mars' },
      { id: 'c', label: 'The Sun' },
      { id: 'd', label: 'Saturn' },
    ],
    correctOptionId: 'c',
    successMessage: 'Super star answer! The Sun is the closest star to Earth.',
    retryTip: 'This glowing ball rises every morning to light up our whole playground.',
  },
  {
    id: 'q-counting',
    topic: 'Counting',
    question: 'Point and count the happy stars below. How many stars are there?',
    visualType: 'stars',
    options: [
      { id: 'a', label: '4 stars' },
      { id: 'b', label: '5 stars' },
      { id: 'c', label: '6 stars' },
      { id: 'd', label: '7 stars' },
    ],
    correctOptionId: 'c',
    successMessage: 'Brilliant counting! There are 6 bright stars twinkling right there.',
    retryTip: 'Try tapping each star slowly from left to right: 1, 2, 3, 4, 5, 6.',
  },
  {
    id: 'q-rabbit',
    topic: 'Animals',
    question: 'Which fluffy friend has long ears, loves to hop, and enjoys crunchy carrots?',
    visualType: 'rabbit',
    options: [
      { id: 'a', label: 'Rabbit' },
      { id: 'b', label: 'Turtle' },
      { id: 'c', label: 'Duck' },
      { id: 'd', label: 'Ladybug' },
    ],
    correctOptionId: 'a',
    successMessage: 'Yay! Rabbits hop fast with their strong back feet and love leafy treats.',
    retryTip: 'It has a puffy cotton tail and says hello by wiggling its pink nose.',
  },
];

export const PAINT_COLORS: PaintColor[] = [
  { name: 'Sky Blue', hex: '#0284C7' },
  { name: 'Sunny Yellow', hex: '#F5B700' },
  { name: 'Mint Green', hex: '#16A34A' },
  { name: 'Berry Red', hex: '#E11D48' },
  { name: 'Tangerine', hex: '#F97316' },
  { name: 'Soft Purple', hex: '#7C3AED' },
  { name: 'Cocoa Brown', hex: '#92400E' },
  { name: 'Meadow Lime', hex: '#65A30D' },
  { name: 'Rose Pink', hex: '#EC4899' },
  { name: 'Midnight Ink', hex: '#1E293B' },
];

export const BRUSH_SIZES = [
  { id: 'small', label: 'Small', size: 6, dotClass: 'w-2 h-2' },
  { id: 'medium', label: 'Medium', size: 14, dotClass: 'w-3.5 h-3.5' },
  { id: 'big', label: 'Big', size: 26, dotClass: 'w-5 h-5' },
] as const;

export const GUIDE_TEMPLATES: { id: GuideTemplateId; label: string }[] = [
  { id: 'sun-hills', label: 'Sun & Hills' },
  { id: 'flower', label: 'Flower' },
  { id: 'rocket', label: 'Rocket' },
  { id: 'blank', label: 'Blank' },
];
