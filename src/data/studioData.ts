export const BRAND = {
  name: 'FILMIIIAJ',
  shortName: 'FILMIIIAJ',
  founder: 'Ajay Kalyana',
  tagline: 'Cinematic Films. Powerful Stories.',
  headline: 'We Create Visual Stories That Make an Impact.',
  email: 'hello.filmiiiaj@gmail.com',
  instagramHandle: '@filmiiiaj',
  instagramUrl: 'https://instagram.com/filmiiiaj',
} as const;

export const HERO_BACKDROP_URL =
  '/src/assets/images/hero_cinema_set_1796758095597.jpg';

/**
 * Automatically generates a frame thumbnail from a Cloudinary video URL
 * using the actual video content at `offsetSeconds` (default: 2s).
 */
export function getAutoVideoThumbnail(
  videoUrl: string,
  offsetSeconds = 2
): string {
  return videoUrl
    .replace(
      '/video/upload/',
      `/video/upload/w_900,c_limit,so_${offsetSeconds},q_auto,f_jpg/`
    )
    .replace(/\.(mp4|mov|webm|m4v)(\?.*)?$/i, '.jpg$2');
}

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Commercial Films',
  'Cafe & Restaurant Videos',
  'Food Review',
  'Hotel & Hospitality',
  'Bridal Shoot',
  'Instagram Reels',
  'Short Podcast',
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  duration: string;
  aspectLabel: '16:9' | '9:16' | '4:3' | '1:1';
  year: string;
  role: string;
  summary: string;
  /**
   * Direct Cloudinary MP4 video URL.
   */
  videoUrl: string;
  /**
   * Optional timestamp (in seconds) for the auto-generated video thumbnail.
   */
  thumbnailOffsetSeconds?: number;
  /**
   * Optional custom thumbnail URL override.
   * Leave undefined to automatically extract a frame from `videoUrl`.
   */
  customThumbnailUrl?: string;
}

/**
 * Returns the manual `customThumbnailUrl` if provided, or automatically
 * generates a unique frame thumbnail from the uploaded Cloudinary video.
 */
export function resolveProjectThumbnail(project: PortfolioProject): string {
  if (project.customThumbnailUrl && project.customThumbnailUrl.trim() !== '') {
    return project.customThumbnailUrl.trim();
  }
  return getAutoVideoThumbnail(
    project.videoUrl,
    project.thumbnailOffsetSeconds ?? 2
  );
}

export interface ShowreelChapter {
  label: string;
  title: string;
  duration: string;
  videoUrl: string;
  customPosterUrl?: string;
  posterOffsetSeconds?: number;
  aspectLabel: '16:9' | '9:16' | '4:3' | '1:1';
}

export function resolveShowreelPoster(chapter: ShowreelChapter): string {
  if (chapter.customPosterUrl && chapter.customPosterUrl.trim() !== '') {
    return chapter.customPosterUrl.trim();
  }
  return getAutoVideoThumbnail(
    chapter.videoUrl,
    chapter.posterOffsetSeconds ?? 2
  );
}

const SHOWREEL_CHAPTERS: ShowreelChapter[] = [
  {
    label: '01',
    title: 'Featured Studio Showreel',
    duration: '00:35',
    videoUrl:
      'https://res.cloudinary.com/tt5udzte/video/upload/v1796812973/Rasingnager_11-08-2026.mp4',
    posterOffsetSeconds: 2,
    aspectLabel: '9:16',
  },
  {
    label: '02',
    title: 'Visual Storytelling Reel',
    duration: '00:23',
    videoUrl:
      'https://res.cloudinary.com/tt5udzte/video/upload/v1796761431/Donora_25-08-2026.mp4',
    posterOffsetSeconds: 2,
    aspectLabel: '9:16',
  },
  {
    label: '03',
    title: 'Product Commercial Showcase',
    duration: '00:18',
    videoUrl:
      'https://res.cloudinary.com/tt5udzte/video/upload/v1796764121/bags.mp4',
    posterOffsetSeconds: 2,
    aspectLabel: '9:16',
  },
];

export const SHOWREEL_CONFIG = {
  title: 'FILMIIIAJ — Official Studio Showreel',
  subtitle: 'Direction, Cinematography, Narrative Editing & Color Finishing',
  duration: SHOWREEL_CHAPTERS[0].duration,
  format: 'Cloudinary HD · 9:16 Vertical',
  videoUrl: SHOWREEL_CHAPTERS[0].videoUrl,
  posterUrl: resolveShowreelPoster(SHOWREEL_CHAPTERS[0]),
  chapters: SHOWREEL_CHAPTERS,
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'donora',
    title: 'Dynamic Visual Reel',
    category: 'Instagram Reels',
    duration: '00:23',
    aspectLabel: '9:16',
    year: '2026',
    role: 'Speed-Ramping · Sound Effects · Color',
    summary:
      'High-retention vertical edit driven by whip-pan transitions, beat-synced sound risers, and kinetic pacing.',
    videoUrl:
      'https://res.cloudinary.com/tt5udzte/video/upload/v1796761431/Donora_25-08-2026.mp4',
    thumbnailOffsetSeconds: 2,
    // customThumbnailUrl: 'https://your-custom-thumbnail-url.jpg',
  },
  {
    id: 'awd-commercial',
    title: 'Commercial Feature Film',
    category: 'Commercial Films',
    duration: '00:34',
    aspectLabel: '9:16',
    year: '2026',
    role: 'Direction · Commercial Edit · Color Grade',
    summary:
      'Precision-paced vertical commercial film sculpted with crisp sound design, dynamic framing, and theatrical color finishing.',
    videoUrl:
      'https://res.cloudinary.com/tt5udzte/video/upload/v1796764110/Awd_28-07-2026.mp4',
    thumbnailOffsetSeconds: 3,
    // customThumbnailUrl: 'https://your-custom-thumbnail-url.jpg',
  },
  {
    id: 'bags-commercial',
    title: 'Product Commercial Showcase',
    category: 'Commercial Films',
    duration: '00:18',
    aspectLabel: '9:16',
    year: '2026',
    role: 'Commercial Editing · Product Motion · Color',
    summary:
      'Clean commercial showcase highlighting leather texture, movement, and rhythmic product transitions.',
    videoUrl:
      'https://res.cloudinary.com/tt5udzte/video/upload/v1796764121/bags.mp4',
    thumbnailOffsetSeconds: 2,
    // customThumbnailUrl: 'https://your-custom-thumbnail-url.jpg',
  },
  {
    id: 'shaina-bathinda-steam',
    title: 'Atmospheric Steam Reel',
    category: 'Instagram Reels',
    duration: '00:15',
    aspectLabel: '9:16',
    year: '2026',
    role: 'Reels Editing · Sound Design · Color Grade',
    summary:
      'Atmospheric vertical reel showcasing warm steam motion, tactile pacing, and rich cinematic contrast.',
    videoUrl:
      'https://res.cloudinary.com/tt5udzte/video/upload/v1796764123/shaina_bathinda_steam.mp4',
    thumbnailOffsetSeconds: 2,
    // customThumbnailUrl: 'https://your-custom-thumbnail-url.jpg',
  },
  {
    id: 'shina-matcha',
    title: 'Matcha Craft Reel',
    category: 'Instagram Reels',
    duration: '00:21',
    aspectLabel: '9:16',
    year: '2026',
    role: 'Cinematography · Sound Design · Edit',
    summary:
      'Sensory vertical cafe reel capturing matcha texture, smooth rhythmic cuts, and warm color finishing.',
    videoUrl:
      'https://res.cloudinary.com/tt5udzte/video/upload/v1796764093/Shina_matcha_25-07-2026.mp4',
    thumbnailOffsetSeconds: 2,
    // customThumbnailUrl: 'https://your-custom-thumbnail-url.jpg',
  },
  {
    id: 'visual-showcase-cut',
    title: 'Visual Showcase — Commercial Cut',
    category: 'Commercial Films',
    duration: '00:09',
    aspectLabel: '9:16',
    year: '2026',
    role: 'Visual Storytelling · Editing · Color',
    summary:
      'Tightly paced vertical showcase cut highlighting motion rhythm, clean transitions, and cinematic grading.',
    videoUrl:
      'https://res.cloudinary.com/tt5udzte/video/upload/v1796764076/sample.mp4',
    thumbnailOffsetSeconds: 2,
    // customThumbnailUrl: 'https://your-custom-thumbnail-url.jpg',
  },
  {
    id: 'donora-cafe',
    title: 'Restaurant Videography',
    category: 'Cafe & Restaurant Videos',
    duration: '00:30',
    aspectLabel: '9:16',
    year: '2026',
    role: 'Videography · Sound Design · Color Grade',
    summary:
      'Cinematic cafe and hospitality showcase capturing warm ambience, craft pours, and tactile visual rhythm.',
    videoUrl:
      'https://res.cloudinary.com/tt5udzte/video/upload/v1796815082/D_onora_24-07-2026.mp4',
    thumbnailOffsetSeconds: 2,
    // customThumbnailUrl: 'https://your-custom-thumbnail-url.jpg',
  },
  {
    id: 'shaina-short-podcast',
    title: 'Short Podcast',
    category: 'Short Podcast',
    duration: '00:53',
    aspectLabel: '9:16',
    year: '2026',
    role: 'Podcast Editing · Audio Mixing · Color Grade',
    summary:
      'Vertical short podcast cut crafted with clean vocal clarity, rhythmic B-roll pacing, and crisp cinematic finishing.',
    videoUrl:
      'https://res.cloudinary.com/tt5udzte/video/upload/v1796815047/Shaina_ss.mp4',
    thumbnailOffsetSeconds: 2,
    // customThumbnailUrl: 'https://your-custom-thumbnail-url.jpg',
  },
  {
    id: 'grill-master-food-commercial',
    title: 'Food Commercial',
    category: 'Cafe & Restaurant Videos',
    duration: '00:20',
    aspectLabel: '9:16',
    year: '2026',
    role: 'Food Videography · Editing · Color Grade',
    summary:
      'Appetizing food promotional commercial showcasing rich culinary textures, dynamic close-up motion, and warm cinematic grading.',
    videoUrl:
      'https://res.cloudinary.com/tt5udzte/video/upload/v1796815032/Grill_master_07-08-2026.mp4',
    thumbnailOffsetSeconds: 2,
    // customThumbnailUrl: 'https://your-custom-thumbnail-url.jpg',
  },
  {
    id: 'donora-cinematic-food-film',
    title: 'Food Cinematic',
    category: 'Cafe & Restaurant Videos',
    duration: '00:29',
    aspectLabel: '9:16',
    year: '2026',
    role: 'Food Videography · Sound Design · Color Grade',
    summary:
      'Cinematic culinary film highlighting rich plating detail, tactile slow-motion movement, and atmospheric warm color grading.',
    videoUrl:
      'https://res.cloudinary.com/tt5udzte/video/upload/v1796815024/donora_12-08-2026.mp4',
    thumbnailOffsetSeconds: 4,
    // customThumbnailUrl: 'https://your-custom-thumbnail-url.jpg',
  },
  {
    id: 'cold-coffee-commercial',
    title: 'Cold Coffee Commercial',
    category: 'Cafe & Restaurant Videos',
    duration: '00:22',
    aspectLabel: '9:16',
    year: '2026',
    role: 'Food Videography · Sound Design · Color Grade',
    summary:
      'Refreshing cold coffee commercial capturing rich chocolate drizzle, slow-motion ice pours, and warm cinematic finishing.',
    videoUrl:
      'https://res.cloudinary.com/tt5udzte/video/upload/v1796813611/Shaina_India_10-08-2026.mp4',
    thumbnailOffsetSeconds: 14,
    // customThumbnailUrl: 'https://your-custom-thumbnail-url.jpg',
  },
  {
    id: 'cinematic-hotel-film',
    title: 'Cinematic Hotel Film',
    category: 'Hotel & Hospitality',
    duration: '00:29',
    aspectLabel: '9:16',
    year: '2026',
    role: 'Cinematic Commercial · Hospitality Film',
    summary:
      'Luxury hospitality film showcasing refined suite interiors, warm ambient architectural lighting, and smooth cinematic camera movement.',
    videoUrl:
      'https://res.cloudinary.com/tt5udzte/video/upload/v1796885619/aw_studio_1.mp4',
    thumbnailOffsetSeconds: 25,
    // customThumbnailUrl: 'https://your-custom-thumbnail-url.jpg',
  },
  {
    id: 'carlos-food-review',
    title: 'Carlos Food Review',
    category: 'Food Review',
    duration: '00:33',
    aspectLabel: '9:16',
    year: '2026',
    role: 'Cinematic Food Review · Editing · Color Grade',
    summary:
      'Cinematic food review highlighting rich slow-cooked flavors, cream pours, and expressive culinary storytelling.',
    videoUrl:
      'https://res.cloudinary.com/tt5udzte/video/upload/v1796885411/Carlos_27-08-2026_1.mp4',
    thumbnailOffsetSeconds: 8.3,
    // customThumbnailUrl: 'https://your-custom-thumbnail-url.jpg',
  },
  {
    id: 'vicky-varun-bridal-cinematic-film',
    title: 'Vicky & Varun – Bridal Cinematic Film',
    category: 'Bridal Shoot',
    duration: '00:35',
    aspectLabel: '9:16',
    year: '2026',
    role: 'Bridal Cinematography · Creative Editing · Color Grade',
    summary:
      'A stunning bridal and wedding cinematic film capturing elegance, beauty, emotions, and timeless wedding moments through creative filmmaking and professional video editing.',
    videoUrl:
      'https://res.cloudinary.com/tt5udzte/video/upload/v1796927547/vicky_varun-compressed.mp4',
    thumbnailOffsetSeconds: 2,
    // customThumbnailUrl: 'https://your-custom-thumbnail-url.jpg',
  },
];

export interface StudioService {
  number: string;
  title: string;
  description: string;
  deliverables: string;
}

export const STUDIO_SERVICES: StudioService[] = [
  {
    number: '01',
    title: 'Professional Video Editing',
    description:
      'Narrative-driven offline and online editing shaped by rhythm, emotional pacing, and immersive sound design.',
    deliverables: 'Long-form films · Brand documentaries · Master cuts',
  },
  {
    number: '02',
    title: 'Reels & Shorts Editing',
    description:
      'High-retention vertical edits engineered for modern feeds with tactile transitions, sound cues, and sharp pacing.',
    deliverables: '9:16 Vertical cuts · Speed-ramping · Subtitled stories',
  },
  {
    number: '03',
    title: 'Commercial Video Editing',
    description:
      'Precision-paced brand spots built to hold attention from the opening frame and elevate product perception.',
    deliverables: 'Hero ad films · Multi-ratio deliverables · Broadcast & web',
  },
  {
    number: '04',
    title: 'Color Grading',
    description:
      'Dedicated color pipelines transforming flat LOG camera captures into cohesive, theatrical visual signatures.',
    deliverables: 'Shot matching · Custom film looks · Rec.709 finishing',
  },
  {
    number: '05',
    title: 'Videography',
    description:
      'Intentional camera movement, sculpted lighting, and cinematic framing on location for brands, cafes, and artists.',
    deliverables: '4K Cinema capture · Gimbal & studio lighting · On-set direction',
  },
  {
    number: '06',
    title: 'Creative Production',
    description:
      'End-to-end visual direction from initial treatment and storyboarding through principal photography and final export.',
    deliverables: 'Concept development · Shot lists · Full post-production',
  },
];
