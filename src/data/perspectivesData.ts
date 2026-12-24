import { assetUrl } from '../utils/assetUrl';
export interface ReflectionEntry {
  id: string;
  numeral: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  layout: 'opening' | 'split-right' | 'offset-left' | 'grounded';
}

export interface ExhibitionPiece {
  id: string;
  plateLabel: string;
  title: string;
  proportion: 'wide' | 'tall' | 'square';
  proportionLabel: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

export interface WorldInterest {
  index: string;
  title: string;
}

export interface StoryFocus {
  label: string;
  note: string;
}

export interface VisualReference {
  code: string;
  title: string;
  offset: 'left' | 'center' | 'right';
}

export interface CuriosityFieldItem {
  code: string;
  subject: string;
  domain: string;
}

export interface FieldNotesAtlas {
  eyebrowLabel: string;
  heading: string;
  supporting: string;
  worlds: WorldInterest[];
  stories: StoryFocus[];
  visualReferences: VisualReference[];
  visualDisciplines: string[];
  curiosities: CuriosityFieldItem[];
}

// Approved owner-authored reflections.
export const REFLECTIONS: ReflectionEntry[] = [
  {
    id: 'reflection-01',
    numeral: '01',
    title: 'The Balance of Being',
    subtitle: 'Life, death and everything in between.',
    layout: 'opening',
    paragraphs: [
      'I sometimes find myself wondering why we live if, eventually, we all die.',
      'But then I think about everything that happens in between: the days we experience, the things we leave behind, the actions we take, the people we affect, the feelings we experience and the generations that may continue after us.',
      'I always seem to arrive at the same thought: without life, there can be no death; without death, there can be no life.',
      'One cannot exist without the other. To me, this is a reminder that everything requires balance. Favouring one side too heavily always brings consequences. Learning to maintain that balance is one of the most important things we can do in life.',
    ],
  },
  {
    id: 'reflection-02',
    numeral: '02',
    title: 'Making Peace with the Unknown',
    subtitle: 'Uncertainty as a source of momentum.',
    layout: 'split-right',
    paragraphs: [
      "Uncertainty is something many people fear. I've come to see it somewhat differently: as fuel.",
      "When something is wrong, we can try to fix it. When something doesn't suit us, we can try to change it. Naturally, we approach uncertainty in much the same way. We work towards making things predictable, establishing control and finding answers.",
      'But eventually, I think most of us realise that uncertainty is one of those things that cannot simply be reasoned with or fixed.',
      'We can work towards shaping our circumstances and doing our best to influence what comes next, but we cannot make everything certain.',
      'At some point, we learn to come to terms with that. We stop treating uncertainty as something that must disappear before we can move forward. We learn to live alongside it.',
      "I believe I've begun to do that myself.",
    ],
  },
  {
    id: 'reflection-03',
    numeral: '03',
    title: 'The Weight of Ambition',
    subtitle: 'The tool that can build or destroy.',
    layout: 'offset-left',
    paragraphs: [
      'Ambition is a double-edged sword.',
      'On one hand, it can be an incredibly powerful motivator, pushing people towards greatness and driving them to accomplish things they once thought impossible.',
      'On the other, that same ambition can lead people towards their own ruin.',
      "I don't think ambition itself is necessarily the problem. Much depends on how it is wielded and how well the person carrying it has trained their mind to handle its weight.",
      'Like any powerful tool, it can be used to further our lives, agendas and goals. But without the discipline to handle it, the very thing that drives us forward can become the thing that works against us.',
    ],
  },
  {
    id: 'reflection-04',
    numeral: '04',
    title: 'When Something Needs Doing',
    subtitle: 'Conviction, responsibility and the cost of getting things done.',
    layout: 'grounded',
    paragraphs: [
      'I tend to be the person people think of when something needs to get done, whether they like me or not.',
      'When I decide that something needs to happen, I commit to seeing it through. I trust my judgement, and I have the resolve to act even when the decision is unpopular, even when it upsets people I care about, or even when someone gets hurt along the way.',
      "Sometimes, that means going against my own ideals. I don't always expect people to understand or agree with what I decide. I've always had the instinct to go where others might hesitate, and I rarely step back once I've made up my mind.",
      "That doesn't mean every decision is right, or that conviction makes its consequences disappear. It means I place considerable trust in my own judgement, and I'm willing to act on it.",
      'At the end of the day, ideals are ideals. The world is rarely ideal in the first place.',
    ],
  },
];

// Approved original environmental exhibition artworks.
export const EXHIBITION_PIECES: ExhibitionPiece[] = [
  {
    id: 'piece-01',
    plateLabel: 'PLATE 01 — HORIZON STUDY I',
    title: 'Horizon Study I',
    proportion: 'wide',
    proportionLabel: '21:9 PANORAMA',
    src: assetUrl('assets/perspectives/exhibition-horizon-01.webp'),
    width: 1680,
    height: 720,
    alt: 'Panoramic 21:9 horizon study with winding river and distant mountains',
  },
  {
    id: 'piece-02',
    plateLabel: 'PLATE 02 — VERTICAL FRAGMENT',
    title: 'Vertical Fragment',
    proportion: 'tall',
    proportionLabel: '3:4 PORTRAIT',
    src: assetUrl('assets/perspectives/exhibition-vertical-02.webp'),
    width: 900,
    height: 1200,
    alt: 'Portrait 3:4 architectural fragment study',
  },
  {
    id: 'piece-03',
    plateLabel: 'PLATE 03 — STILLNESS STUDY',
    title: 'Stillness Study',
    proportion: 'square',
    proportionLabel: '4:3 LANDSCAPE',
    src: assetUrl('assets/perspectives/exhibition-stillness-03.webp'),
    width: 1200,
    height: 900,
    alt: 'Landscape 4:3 stillness study',
  },
];

// Confirmed owner Field Notes inventory (four curated territories).
export const FIELD_NOTES_ATLAS: FieldNotesAtlas = {
  eyebrowLabel: 'FIELD NOTES',
  heading: 'Things I return to.',
  supporting:
    'Worlds, stories, influences and curiosities that occupy my attention beyond the things I build.',
  worlds: [
    { index: '01', title: 'Red Dead Redemption 2' },
    { index: '02', title: 'Cyberpunk 2077' },
    { index: '03', title: 'Ghost of Tsushima' },
    { index: '04', title: 'Control' },
    { index: '05', title: 'God of War' },
    { index: '06', title: 'Dark Souls' },
    { index: '07', title: 'Grand Theft Auto V & VI' },
    { index: '08', title: 'Honkai: Star Rail' },
    { index: '09', title: 'Valorant' },
  ],
  stories: [
    { label: 'Literature & Reading', note: 'Written works, prose form, and close reading.' },
    { label: 'Writing & Narration', note: 'Shaping thought, pacing, and narrative voice.' },
    {
      label: 'Communication & Storytelling',
      note: 'How complex or quiet ideas travel between people.',
    },
  ],
  visualReferences: [
    { code: 'REF // A', title: 'To Be Hero X', offset: 'left' },
    { code: 'REF // B', title: 'Fire Force', offset: 'center' },
    { code: 'REF // C', title: 'Soul Eater', offset: 'right' },
  ],
  visualDisciplines: [
    'Anime & Visual Storytelling',
    'Cinematic Composition & Visual Aesthetics',
  ],
  curiosities: [
    {
      code: 'CUR // 01',
      subject: 'Artificial Intelligence',
      domain: 'Ongoing Inquiry',
    },
    {
      code: 'CUR // 02',
      subject: 'Cloud Technology & Infrastructure',
      domain: 'Ongoing Inquiry',
    },
    {
      code: 'CUR // 03',
      subject: 'Computer Hardware & Technology',
      domain: 'Ongoing Inquiry',
    },
    {
      code: 'CUR // 04',
      subject: 'Systems & How Technology Works',
      domain: 'Ongoing Inquiry',
    },
    {
      code: 'CUR // 05',
      subject: 'Audiovisual & Immersive Entertainment Technology',
      domain: 'Ongoing Inquiry',
    },
  ],
};

// Backwards-compatible non-empty indicator for PerspectivesPage chapter visibility.
export const FIELD_NOTES = FIELD_NOTES_ATLAS.worlds;
