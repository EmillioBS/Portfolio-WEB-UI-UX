export type Lang = 'id' | 'en';

export type ProjectCategory =
  | 'all'
  | 'esports'
  | 'social'
  | 'video'
  | 'brand'
  | 'ads'
  | 'corporate';

export interface BilingualText {
  id: string;
  en: string;
}

export interface ProjectMetric {
  value: string;
  label: BilingualText;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: BilingualText;
  client: string;
  role: BilingualText;
  year: string;
  categories: ProjectCategory[];
  primaryCategory: Exclude<ProjectCategory, 'all'>;
  cover: string;
  gallery: { src: string; caption: BilingualText }[];
  headlineMetric: string;
  accentGradient: string;
  summary: BilingualText;
  challenge: BilingualText;
  strategy: BilingualText;
  execution: BilingualText;
  metrics: ProjectMetric[];
  tools: string[];
  links?: ProjectLink[];
}

export interface ExperienceItem {
  id: string;
  group: 'social' | 'design' | 'organization';
  role: string;
  company: string;
  period: BilingualText;
  badge?: BilingualText;
  highlights: BilingualText[];
}

export interface BlogNote {
  id: string;
  slug: string;
  category: BilingualText;
  date: string;
  readTime: string;
  metricBadge: string;
  cover: string;
  title: BilingualText;
  excerpt: BilingualText;
  sections: {
    heading: BilingualText;
    body: BilingualText;
  }[];
  takeaways: BilingualText[];
}

export interface MobileChannelPost {
  image: string;
  title: string;
  format: 'Reel' | 'Carousel' | 'Story' | 'Insights';
  caption: BilingualText;
  likes: string;
  reach: string;
}

export interface MobileChannel {
  id: string;
  handle: string;
  name: string;
  verified: boolean;
  followers: string;
  tagline: BilingualText;
  accent: string;
  posts: MobileChannelPost[];
}

export interface MplPlatformMetric {
  id: 'total' | 'instagram' | 'tiktok' | 'facebook' | 'youtube';
  label: string;
  s17: {
    posts: string;
    engagement: string;
    reach: string;
    views: string;
    er: string;
    reachNum: number;
    viewsNum: number;
    engNum: number;
    erNum: number;
  };
  s18: {
    posts: string;
    engagement: string;
    reach: string;
    views: string;
    er: string;
    reachNum: number;
    viewsNum: number;
    engNum: number;
    erNum: number;
  };
  highlight: BilingualText;
}

export const MPL_COMPARISON: MplPlatformMetric[] = [
  {
    id: 'total',
    label: 'All Platforms',
    s17: {
      posts: '6,498',
      engagement: '144.6M',
      reach: '3.01B',
      views: '4.00B',
      er: '4.80%',
      reachNum: 3014829706,
      viewsNum: 4002875261,
      engNum: 144636428,
      erNum: 4.8,
    },
    s18: {
      posts: '6,032',
      engagement: '78.9M',
      reach: '1.69B',
      views: '2.41B',
      er: '4.66%',
      reachNum: 1691525982,
      viewsNum: 2412242072,
      engNum: 78906218,
      erNum: 4.66,
    },
    highlight: {
      id: 'Gabungan 2 musim lintas 4 platform: 12,530 total post, 4.70B+ Reach, 6.41B+ Views/Impressions, dan 223.5M+ Engagement dengan ER stabil di kisaran 4.7%.',
      en: 'Combined 2-season cross-platform impact: 12,530 posts, 4.70B+ Reach, 6.41B+ Views/Impressions, and 223.5M+ Engagement holding steady around ~4.7% ER.',
    },
  },
  {
    id: 'instagram',
    label: 'Instagram',
    s17: {
      posts: '2,031',
      engagement: '47.97M',
      reach: '883.6M',
      views: '1.77B',
      er: '5.43%',
      reachNum: 883572253,
      viewsNum: 1766513592,
      engNum: 47966506,
      erNum: 5.43,
    },
    s18: {
      posts: '1,968',
      engagement: '33.71M',
      reach: '732.7M',
      views: '1.40B',
      er: '4.60%',
      reachNum: 732650618,
      viewsNum: 1399513929,
      engNum: 33711365,
      erNum: 4.6,
    },
    highlight: {
      id: 'Channel utama Narrative & Dynamic storytelling: tembus 3.16B+ Views/Impressions gabungan di S17 & S18 dengan volume hampir 2,000 post per musim.',
      en: 'Flagship Narrative & Dynamic hub: 3.16B+ combined Views/Impressions across S17 & S18 shipping nearly 2,000 posts per season.',
    },
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    s17: {
      posts: '1,551',
      engagement: '74.86M',
      reach: '1.70B',
      views: '1.70B',
      er: '4.41%',
      reachNum: 1695936262,
      viewsNum: 1695936262,
      engNum: 74857425,
      erNum: 4.41,
    },
    s18: {
      posts: '985',
      engagement: '30.13M',
      reach: '643.1M',
      views: '643.1M',
      er: '4.69%',
      reachNum: 643110447,
      viewsNum: 643110447,
      engNum: 30132870,
      erNum: 4.69,
    },
    highlight: {
      id: 'Efisiensi short-form meningkat: meski jumlah post lebih selektif di S18 (985 vs 1,551), Engagement Rate TikTok justru naik dari 4.41% ke 4.69% (+0.28%).',
      en: 'Higher short-form efficiency: with tighter S18 curation (985 vs 1,551 posts), TikTok ER climbed from 4.41% to 4.69% (+0.28%).',
    },
  },
  {
    id: 'facebook',
    label: 'Facebook',
    s17: {
      posts: '1,899',
      engagement: '19.04M',
      reach: '183.4M',
      views: '288.5M',
      er: '10.39%',
      reachNum: 183366192,
      viewsNum: 288470408,
      engNum: 19044958,
      erNum: 10.39,
    },
    s18: {
      posts: '1,851',
      engagement: '13.42M',
      reach: '128.3M',
      views: '182.2M',
      er: '10.45%',
      reachNum: 128347066,
      viewsNum: 182199845,
      engNum: 13416918,
      erNum: 10.45,
    },
    highlight: {
      id: 'ER tertinggi di semua platform — konsisten di atas 10% dan naik dari 10.39% (S17) menjadi 10.45% (S18) berkat diskusi komunitas yang aktif.',
      en: 'Highest ER across all platforms — consistently above 10% and growing from 10.39% (S17) to 10.45% (S18) via active community discussions.',
    },
  },
  {
    id: 'youtube',
    label: 'YouTube',
    s17: {
      posts: '1,017',
      engagement: '2.77M',
      reach: '252.0M',
      views: '252.0M',
      er: '1.10%',
      reachNum: 251954999,
      viewsNum: 251954999,
      engNum: 2767539,
      erNum: 1.1,
    },
    s18: {
      posts: '1,228',
      engagement: '1.65M',
      reach: '187.4M',
      views: '187.4M',
      er: '0.88%',
      reachNum: 187417851,
      viewsNum: 187417851,
      engNum: 1645065,
      erNum: 0.88,
    },
    highlight: {
      id: 'Volume output YouTube naik +20.7% di S18 (1,017 → 1,228 post/Shorts) menghasilkan 439.4M+ total views gabungan dua musim.',
      en: 'YouTube publishing volume scaled +20.7% in S18 (1,017 → 1,228 uploads/Shorts), delivering 439.4M+ combined two-season views.',
    },
  },
];

export const PROFILE = {
  fullName: 'Emillio Bintang Setyanto S',
  shortName: 'Emillio.',
  role: {
    id: 'Social Media & Content Strategist',
    en: 'Social Media & Content Strategist',
  },
  location: 'Jakarta Timur, DKI Jakarta 13770',
  birthDate: '05 April 2004',
  phoneDisplay: '+62 895 3948 43452',
  phoneRaw: '62895394843452',
  email: 'emillio.business@gmail.com',
  linkedin: 'https://www.linkedin.com/in/emilliobs/',
  avatar: '/assets/profile-emillio.webp',
  cvPdf: '/assets/CV_Emillio_Social_Media_Content_Strategist.pdf',
  education: {
    degree: {
      id: 'Diploma Periklanan (D3)',
      en: 'Diploma in Advertising (D3)',
    },
    school: 'Politeknik Negeri Media Kreatif Jakarta',
    period: '2022 – 2025',
    gpa: 'IPK 3.76 / 4.00',
  },
  certification: {
    title: 'Fundamentals of Digital Marketing',
    issuer: 'Google Skillshop',
    year: '2025',
  },
  bio: {
    id: 'Content Strategist & Social Media Officer di balik ekosistem konten nasional MLBB Esports ID (MPL ID S17 & S18) dengan total gabungan 4.7B+ Reach, 6.41B+ Views/Impressions, dan 223.5M+ Engagement lintas Instagram, TikTok, Facebook, dan YouTube. Terbiasa mengolah data insight jadi konten naratif yang perform, sekaligus eksekusi visual & video sendiri pakai Adobe Suite dan CapCut.',
    en: 'Content Strategist & Social Media Officer behind MLBB Esports ID’s national content ecosystem (MPL ID S17 & S18), contributing to 4.7B+ combined Reach, 6.41B+ Views/Impressions, and 223.5M+ Engagement across Instagram, TikTok, Facebook, and YouTube. Experienced turning performance analytics into high-impact stories while executing visuals and video independently in Adobe Suite & CapCut.',
  },
};

export const CATEGORIES: { id: ProjectCategory; label: BilingualText }[] = [
  { id: 'all', label: { id: 'All Work', en: 'All Work' } },
  { id: 'esports', label: { id: 'Esports & Gaming', en: 'Esports & Gaming' } },
  { id: 'social', label: { id: 'Social Strategy', en: 'Social Strategy' } },
  { id: 'video', label: { id: 'Viral Video & Reels', en: 'Viral Video & Reels' } },
  { id: 'brand', label: { id: 'Brand & AI Design', en: 'Brand & AI Design' } },
  { id: 'ads', label: { id: 'Digital Ads & Pitch', en: 'Digital Ads & Pitch' } },
  { id: 'corporate', label: { id: 'Corporate & B2B', en: 'Corporate & B2B' } },
];

export const PROJECTS: Project[] = [
  {
    id: 'mpl-indonesia-s17',
    title: 'MPL Indonesia S17 — Narrative Engine',
    subtitle: {
      id: 'Content strategy end-to-end & matchday visual lintas 4 platform untuk MLBB Esports ID',
      en: 'End-to-end content strategy & matchday narrative engine across 4 platforms for MLBB Esports ID',
    },
    client: 'Mineski Indonesia · MLBB Esports ID',
    role: { id: 'Social Media Officer', en: 'Social Media Officer' },
    year: '2026',
    categories: ['esports', 'social'],
    primaryCategory: 'esports',
    cover: '/assets/work/mpl-no-more-undefeated.webp',
    headlineMetric: '3.01B+ Reach',
    accentGradient: 'from-blue-600/30 via-indigo-900/40 to-black',
    gallery: [
      {
        src: '/assets/work/mpl-no-more-undefeated.webp',
        caption: { id: 'Matchday Storyline: No More Undefeated!', en: 'Matchday Storyline: No More Undefeated!' },
      },
      {
        src: '/assets/work/mpl-derbi-internasional.webp',
        caption: { id: 'Derbi Internasional — Head-to-head rivalry visual', en: 'Derbi Internasional — Head-to-head rivalry visual' },
      },
      {
        src: '/assets/work/mpl-world-class.webp',
        caption: { id: 'World Class Only — Narrative match poster', en: 'World Class Only — Narrative match poster' },
      },
      {
        src: '/assets/work/mpl-roda-nasib.webp',
        caption: { id: 'Roda Nasib Berputar — Playoff momentum storytelling', en: 'Roda Nasib Berputar — Playoff momentum storytelling' },
      },
      {
        src: '/assets/work/mpl-champions-milestone.webp',
        caption: { id: 'Milestone Champions — Data-driven statistical visual', en: 'Milestone Champions — Data-driven statistical visual' },
      },
      {
        src: '/assets/work/mpl-hidup-mati-playoffs.webp',
        caption: { id: 'Hidup Mati Menuju Playoffs — High-stakes scenario breakdown', en: 'Playoff Qualification Scenarios — High-stakes narrative breakdown' },
      },
    ],
    summary: {
      id: 'Ikut menangani produksi konten Narrative (visual/desain) dan Dynamic (video) untuk MLBB Esports ID dengan copywriting bilingual (ID & EN) sepanjang MPL Indonesia Season 17 — total 6,498 post lintas IG, TikTok, FB, dan YouTube.',
      en: 'Contributed to end-to-end Narrative (visual/design) and Dynamic (video) pipelines for MLBB Esports ID with bilingual (ID & EN) copywriting throughout MPL Indonesia Season 17 — totaling 6,498 posts across IG, TikTok, FB, and YouTube.',
    },
    challenge: {
      id: 'Menjaga hype dan percakapan jutaan fans esports tiap pekan dari Regular Season sampai Playoffs, tanpa menurunkan kualitas storytelling maupun kecepatan rilis real-time.',
      en: 'Sustaining weekly conversation momentum among millions of esports fans from Regular Season to Playoffs while balancing narrative depth with real-time publishing speed.',
    },
    strategy: {
      id: 'Mengolah statistik match mentah, klasemen, dan rivalitas player jadi storyline emosional (unbeaten streak, skenario hidup-mati playoffs, milestone rekor) yang gampang di-share.',
      en: 'Transforming raw match statistics, standings, and player rivalries into emotionally charged storylines (unbeaten streaks, playoff survival scenarios, milestone records) built for shares.',
    },
    execution: {
      id: 'Kolaborasi harian bareng graphic designer & video editor dalam ritme cepat, nulis caption bilingual yang memancing diskusi fans, dan menyelaraskan kalender konten lintas 4 platform.',
      en: 'Collaborated daily with graphic designers & video editors in a rapid pipeline, crafting discussion-sparking bilingual captions aligned across 4 social platforms.',
    },
    metrics: [
      { value: '3.01B+', label: { id: 'Total Reach (4 Platform)', en: 'Cross-Platform Reach' } },
      { value: '4.00B+', label: { id: 'Total Impressions', en: 'Total Impressions' } },
      { value: '144.6M+', label: { id: 'Total Engagement (4.80% ER)', en: 'Total Engagement (4.80% ER)' } },
      { value: '6,498', label: { id: 'Total Post (IG ER 5.43%)', en: 'Total Posts (IG ER 5.43%)' } },
    ],
    tools: ['Content Strategy', 'Bilingual Copywriting', 'Instagram Insights', 'Adobe Photoshop', 'CapCut'],
  },
  {
    id: 'mpl-s18-wrapped',
    title: 'MPL ID S18 Wrapped — Kembali ke Surabaya',
    subtitle: {
      id: 'Merangkai data performa musim & cerita kepulangan MPL ID ke Surabaya dalam carousel Wrapped (2.41B+ views & 1.69B+ reach)',
      en: 'Translating season milestones & Surabaya’s historic return into the closing Wrapped carousel (2.41B+ views & 1.69B+ reach)',
    },
    client: 'Mineski Indonesia · MLBB Esports ID',
    role: { id: 'Social Media Officer', en: 'Social Media Officer' },
    year: '2026',
    categories: ['esports', 'social'],
    primaryCategory: 'esports',
    cover: '/assets/work/mpl-s18-wrapped-1.webp',
    headlineMetric: '2.41B+ Views',
    accentGradient: 'from-cyan-500/30 via-blue-900/50 to-black',
    gallery: [
      {
        src: '/assets/work/mpl-s18-wrapped-1.webp',
        caption: {
          id: 'Kembali ke Surabaya: Sejarah Baru Tercipta! — Cover MPL ID Season 18 Wrapped',
          en: 'Back to Surabaya: New History Made! — MPL ID Season 18 Wrapped Cover',
        },
      },
      {
        src: '/assets/work/mpl-s18-wrapped-2.webp',
        caption: {
          id: 'Back to Surabaya — Pahlawan Lama (RRQ S2) vs Pahlawan Baru (Team Vitality S18)',
          en: 'Back to Surabaya — Old Heroes (RRQ S2) vs New Heroes (Team Vitality S18)',
        },
      },
      {
        src: '/assets/work/mpl-s18-wrapped-3.webp',
        caption: {
          id: '60,872+ Pengunjung Playoffs Surabaya (Jatim Expo & TP 6) & 73,920+ Total Pengunjung',
          en: '60,872+ Surabaya Playoffs Attendees (Jatim Expo & TP 6) & 73,920+ Season Total',
        },
      },
      {
        src: '/assets/work/mpl-s18-wrapped-4.webp',
        caption: {
          id: '2.41 Miliar+ Views di Seluruh Platform & 75.8 Juta+ Jam Ditonton',
          en: '2.41B+ Cross-Platform Views & 75.8M+ Hours Watched (YT, TikTok, FB, Twitch)',
        },
      },
      {
        src: '/assets/work/mpl-s18-wrapped-5.webp',
        caption: {
          id: 'Matur Nuwun, Surabaya! — Closing Tribute MPL ID Season 18',
          en: 'Matur Nuwun, Surabaya! — Emotional Season 18 Closing Tribute',
        },
      },
    ],
    summary: {
      id: 'Merancang alur storytelling carousel MPL ID Season 18 Wrapped bertema "Kembali ke Surabaya" — mengolah data musim dari 6,032 post lintas 4 platform (1.69B+ Reach, 2.41B+ Views, 78.9M+ Engagement, 4.66% ER) menjadi konten penutup yang emosional dan mudah dibagikan.',
      en: 'Crafted the "Back to Surabaya" MPL ID Season 18 Wrapped carousel narrative — translating full-season insights across 6,032 cross-platform posts (1.69B+ Reach, 2.41B+ Views, 78.9M+ Engagement, 4.66% ER) into an emotional, shareable closing series.',
    },
    challenge: {
      id: 'Menutup musim MPL ID S18 dengan seri rekap yang nggak kerasa kayak laporan korporat kaku, tapi benar-benar bikin bangga fans Surabaya sekaligus merayakan juara baru.',
      en: 'Closing MPL ID S18 with a recap series that avoids dry report-style slides while celebrating Surabaya’s local pride and crowning a new champion.',
    },
    strategy: {
      id: 'Menyusun alur emosi 5 slide yang mengalir: opener megah panggung Kota Pahlawan → nostalgia "Pahlawan Lama (S2) vs Pahlawan Baru (S18)" → bukti keramaian 60,872+ pengunjung Playoffs → rekor digital 2.41B+ views & 75.8M+ jam tonton → penutup hangat "Matur Nuwun, Surabaya!".',
      en: 'Engineered a 5-slide emotional arc: iconic Surabaya arena opener → "Old Heroes (S2) vs New Heroes (S18)" legacy bridge → 60,872+ live Playoffs crowd energy → 2.41B+ digital views & 75.8M+ hours watched → warm "Matur Nuwun, Surabaya!" closer.',
    },
    execution: {
      id: 'Memadukan copywriting lokal yang dekat dengan audiens ("Kota Pahlawan", "arek-arek Suroboyo", "Matur Nuwun") dan data performa lintas platform (IG 4.60% ER, TikTok naik ke 4.69% ER, FB 10.45% ER) untuk mendorong save & share pasca-Grand Finals.',
      en: 'Paired culturally resonant local copy ("Kota Pahlawan", "arek-arek Suroboyo", "Matur Nuwun") with cross-platform analytics (IG 4.60% ER, TikTok up to 4.69% ER, FB 10.45% ER) to maximize post-Grand Finals saves and shares.',
    },
    metrics: [
      { value: '2.41B+', label: { id: 'Total Views (6,032 Posts)', en: 'Total Views (6,032 Posts)' } },
      { value: '1.69B+', label: { id: 'Cross-Platform Reach', en: 'Cross-Platform Reach' } },
      { value: '78.9M+', label: { id: 'Engagement (4.66% ER)', en: 'Engagement (4.66% ER)' } },
      { value: '4.69% / 10.45%', label: { id: 'ER TikTok & Facebook Naik', en: 'TikTok & FB ER Growth' } },
    ],
    tools: ['Data Storytelling', 'Carousel Architecture', 'Cultural Copywriting', 'Cross-Platform Insights'],
  },
  {
    id: 'mpl-s17-wrapped',
    title: 'MPL ID S17 Wrapped — Data Storytelling',
    subtitle: {
      id: 'Mengubah rekor miliaran views dan kehadiran arena S17 jadi carousel akhir musim yang emosional',
      en: 'Translating billion-view S17 milestones into shareable season-wrapped graphics',
    },
    client: 'Mineski Indonesia · MLBB Esports ID',
    role: { id: 'Social Media & Narrative Strategist', en: 'Social Media & Narrative Strategist' },
    year: '2026',
    categories: ['esports', 'social'],
    primaryCategory: 'social',
    cover: '/assets/work/mpl-wrapped-1.webp',
    headlineMetric: '3.9B+ Views',
    accentGradient: 'from-amber-500/20 via-blue-900/40 to-black',
    gallery: [
      {
        src: '/assets/work/mpl-wrapped-1.webp',
        caption: { id: 'MPL ID Season 17 Wrapped — Cover Storytelling', en: 'MPL ID Season 17 Wrapped — Cover Storytelling' },
      },
      {
        src: '/assets/work/mpl-wrapped-2.webp',
        caption: { id: '3.9B Content Views — Pencapaian lintas platform digital', en: '3.9B Content Views — Cross-platform digital impact' },
      },
      {
        src: '/assets/work/mpl-wrapped-3.webp',
        caption: { id: '105.5M Hours Watched & 2.9M Peak Viewers on YouTube', en: '105.5M Hours Watched & 2.9M Peak Viewers on YouTube' },
      },
      {
        src: '/assets/work/mpl-wrapped-4.webp',
        caption: { id: '117,960 Total Attendance & 101,597 Playoffs Attendance', en: '117,960 Total Attendance & 101,597 Playoffs Attendance' },
      },
      {
        src: '/assets/work/mpl-last-key-paris.webp',
        caption: { id: 'The Last Key to Paris — Emotional Playoff Storyline', en: 'The Last Key to Paris — Emotional Playoff Storyline' },
      },
    ],
    summary: {
      id: 'Merangkai data performa musim S17 (views, hours watched, peak viewers, offline attendance) ke dalam seri visual Wrapped yang merayakan energi komunitas.',
      en: 'Packaging full-season S17 viewership and arena attendance milestones into an emotional Wrapped visual series celebrating community pride.',
    },
    challenge: {
      id: 'Angka rekap turnamen sering terasa kering seperti laporan biasa kalau cuma disajikan sebagai infografis statis.',
      en: 'End-of-season recap metrics often feel dry like corporate reports when presented as plain infographics.',
    },
    strategy: {
      id: 'Menjadikan fans sebagai bintang utama di tiap slide statistik — memadukan tipografi emas sinematik, foto crowd arena, dan copywriting apresiatif.',
      en: 'Positioning fans as the protagonist of every metric slide—combining cinematic gold typography with live crowd photography and celebratory copy.',
    },
    execution: {
      id: 'Menyusun alur carousel berurutan dari opener arena, 3.9B Content Views, 105.5M Hours Watched, sampai 117,960 penonton offline.',
      en: 'Structured a sequential carousel arc from arena opener through 3.9B Content Views, 105.5M Hours Watched, and 117,960 live attendees.',
    },
    metrics: [
      { value: '3.9B+', label: { id: 'Content Views', en: 'Content Views' } },
      { value: '105.5M', label: { id: 'Hours Watched', en: 'Hours Watched' } },
      { value: '2.9M', label: { id: 'Peak Viewers YouTube', en: 'YouTube Peak Viewers' } },
      { value: '117,960', label: { id: 'Total Attendance', en: 'Total Attendance' } },
    ],
    tools: ['Data Storytelling', 'Carousel Architecture', 'Copywriting', 'Instagram Strategy'],
  },
  {
    id: 'ewc-2026-mlbb',
    title: 'MWI & MSC at EWC 2026 — Global Roadshow',
    subtitle: {
      id: 'Planning & eksekusi konten internasional untuk MWI, MSC at EWC 2026 & Asian Games Qualifier',
      en: 'International tournament content planning for MWI, MSC at EWC 2026 & Asian Games Qualifier',
    },
    client: 'Mineski Indonesia · MLBB Esports ID',
    role: { id: 'Social Media Officer', en: 'Social Media Officer' },
    year: '2026',
    categories: ['esports', 'social'],
    primaryCategory: 'esports',
    cover: '/assets/work/ewc-new-grand-finals.webp',
    headlineMetric: '5 Major Events',
    accentGradient: 'from-cyan-500/25 via-blue-900/40 to-black',
    gallery: [
      {
        src: '/assets/work/ewc-new-grand-finals.webp',
        caption: { id: 'New Grand Finals — MSC at EWC 2026 hype key art', en: 'New Grand Finals — MSC at EWC 2026 hype key art' },
      },
      {
        src: '/assets/work/ewc-queens-mwi.webp',
        caption: { id: 'The Queens Return — MWI Women’s Invitational Spotlight', en: 'The Queens Return — MWI Women’s Invitational Spotlight' },
      },
      {
        src: '/assets/work/ewc-kelra-misi.webp',
        caption: { id: 'Misi Balas Dendam Kelra — Player Rivalry Feature', en: 'Kelra’s Redemption Arc — Player Rivalry Feature' },
      },
      {
        src: '/assets/work/ewc-triple-champions.webp',
        caption: { id: 'Triple Champions Cycle? — Legacy storytelling visual', en: 'Triple Champions Cycle? — Legacy storytelling visual' },
      },
      {
        src: '/assets/work/ewc-mother-of-tank.webp',
        caption: { id: 'The Mother of Tank — MWI Icon Portrait', en: 'The Mother of Tank — MWI Icon Portrait' },
      },
    ],
    summary: {
      id: 'Mendukung content planning dan eksekusi narasi lintas 5 turnamen besar MLBB Esports ID: MPL ID S17 & S18, Asian Games 2026 Qualifier, MWI at EWC 2026, dan MSC at EWC 2026.',
      en: 'Supported content planning and narrative execution across five flagship MLBB Esports ID tournaments including MPL ID S17 & S18, Asian Games 2026 Qualifier, and MWI & MSC at EWC 2026.',
    },
    challenge: {
      id: 'Membangun kebanggaan nasional buat delegasi Indonesia (baik tim pria maupun Srikandi MWI) di panggung global Esports World Cup.',
      en: 'Building national pride for Indonesian delegations (both men’s teams and MWI women’s rosters) on the Esports World Cup global stage.',
    },
    strategy: {
      id: 'Mengangkat kisah personal player, quote cards langsung, dan sejarah dominasi regional supaya fans Indonesia ikut hype sejak hari pertama.',
      en: 'Spotlighted personal player arcs, direct player quotes, and regional legacy comparisons so fans felt emotionally invested from day one.',
    },
    execution: {
      id: 'Produksi konten visual naratif & dynamic video secara paralel mengikuti jadwal turnamen internasional dengan standar copy bilingual.',
      en: 'Coordinated parallel narrative visual & dynamic video assets under tight international broadcast schedules with bilingual copy standards.',
    },
    metrics: [
      { value: '5 Events', label: { id: 'Turnamen Besar 2026', en: '2026 Tournament Scope' } },
      { value: 'ID & EN', label: { id: 'Bilingual Copywriting', en: 'Bilingual Copy Standard' } },
      { value: 'Real-Time', label: { id: 'Matchday Publishing', en: 'Matchday Publishing Tempo' } },
    ],
    tools: ['Tournament Content Planning', 'Player Storytelling', 'Bilingual Copywriting', 'Social Operations'],
  },
  {
    id: 'msc-2024-global',
    title: 'MLBB MSC 2024 — @mlbbesports_official',
    subtitle: {
      id: 'Daily content strategy akun global selama MSC 2024 dengan pertumbuhan +65,000 followers',
      en: 'Daily global Instagram strategy during MLBB MSC 2024 driving +65,000 new followers',
    },
    client: 'Mineski Global · @mlbbesports_official',
    role: { id: 'Freelance Social Media Officer', en: 'Freelance Social Media Officer' },
    year: '2024',
    categories: ['esports', 'social', 'video'],
    primaryCategory: 'esports',
    cover: '/assets/work/msc-intl-trophies.webp',
    headlineMetric: '+65K Followers',
    accentGradient: 'from-blue-500/35 via-indigo-950/60 to-black',
    gallery: [
      {
        src: '/assets/work/msc-intl-trophies.webp',
        caption: { id: 'International Trophies — Regional Dominance Carousel', en: 'International Trophies — Regional Dominance Carousel' },
      },
      {
        src: '/assets/work/msc-wildcard-day1.webp',
        caption: { id: 'Wild Card Day 1 — Live Broadcast Schedule Visual', en: 'Wild Card Day 1 — Live Broadcast Schedule Visual' },
      },
      {
        src: '/assets/work/msc-group-stage.webp',
        caption: { id: 'Group Stage Day 1 — Matchday Lineup Graphic', en: 'Group Stage Day 1 — Matchday Lineup Graphic' },
      },
      {
        src: '/assets/work/msc-malaysian-curse.webp',
        caption: { id: 'The Malaysian International Curse — Viral Storyline Post', en: 'The Malaysian International Curse — Viral Storyline Post' },
      },
      {
        src: '/assets/work/msc-tiktok-drops.webp',
        caption: { id: 'TikTok Drops Livestream — Audience Activation Campaign', en: 'TikTok Drops Livestream — Audience Activation Campaign' },
      },
      {
        src: '/assets/work/msc-reel-top3.webp',
        caption: { id: 'Top 3 Players Reel — Vertical Highlight Format', en: 'Top 3 Players Reel — Vertical Highlight Format' },
      },
      {
        src: '/assets/work/msc-reel-top10.webp',
        caption: { id: 'Top 10 Plays Knockout Stage — High-Retention Reel', en: 'Top 10 Plays Knockout Stage — High-Retention Reel' },
      },
    ],
    summary: {
      id: 'Pegang content strategy dan eksekusi harian akun global @mlbbesports_official selama turnamen internasional MLBB MSC 2024 (Juni–Agustus 2024).',
      en: 'Owned daily content strategy and execution for the global @mlbbesports_official Instagram account throughout MLBB MSC 2024 (June–August 2024).',
    },
    challenge: {
      id: 'Menjangkau fans multi-region (Indonesia, Filipina, Malaysia, Thailand, EMEA) dalam bahasa Inggris sambil tetap menangkap kultur dan banter khas tiap region.',
      en: 'Engaging a multi-region global audience (ID, PH, MY, TH, EMEA) in English while preserving local esports culture and hype.',
    },
    strategy: {
      id: 'Merancang seri carousel profil player & sejarah trofi internasional yang shareable, dipadukan jadwal matchday rapi dan Reels Top 10 Plays.',
      en: 'Designed highly shareable player-profile and international trophy carousel series paired with crystal-clear match schedules and Top 10 Plays Reels.',
    },
    execution: {
      id: 'Koordinasi real-time bareng desainer & video editor selama turnamen berlangsung untuk rilis roster announcement, hasil match, dan gameplay highlights.',
      en: 'Coordinated real-time with designers and video editors during live matches to deliver roster announcements, match results, and gameplay Reels.',
    },
    metrics: [
      { value: '+65,000', label: { id: 'Followers Baru', en: 'New Followers Gained' } },
      { value: 'Global', label: { id: 'Akun Resmi @mlbbesports_official', en: 'Official Global Handle' } },
      { value: '4+ Reels', label: { id: 'Seri Highlight Knockout & Top Plays', en: 'Knockout & Top Plays Reel Series' } },
    ],
    tools: ['Global Social Strategy', 'English Copywriting', 'Carousel Design Brief', 'Reels Direction'],
    links: [
      { label: 'MSC Top 3 Players Reel', url: 'https://www.instagram.com/reel/C9AYFyayYry/' },
      { label: 'MSC Gameplay Highlight Reel', url: 'https://www.instagram.com/reel/C9FN5xGSTOW/' },
      { label: 'MSC Top 10 Plays #1', url: 'https://www.instagram.com/reel/C9hh3_LSAD0/' },
      { label: 'MSC Top 10 Plays #2', url: 'https://www.instagram.com/reel/C9jPjERycmy/' },
    ],
  },
  {
    id: 'podcast-pedjuang',
    title: '@podcast_pedjuang — Breaking News Political Meme',
    subtitle: {
      id: 'Menciptakan format viral 8 juta+ views dan 87.6% non-followers reach dalam 3 bulan',
      en: 'Pioneered a viral video format earning 8M+ views and 87.6% non-follower reach in 90 days',
    },
    client: 'Sigma Works · @podcast_pedjuang',
    role: { id: 'Video Editor Intern (End-to-End Content Owner)', en: 'Video Editor Intern (End-to-End Content Owner)' },
    year: '2025',
    categories: ['video', 'social'],
    primaryCategory: 'video',
    cover: '/assets/work/pedjuang-viral-cover.webp',
    headlineMetric: '8.08M Views',
    accentGradient: 'from-rose-600/25 via-blue-950/60 to-black',
    gallery: [
      {
        src: '/assets/work/pedjuang-viral-cover.webp',
        caption: { id: 'Format Viral "Breaking News Political Meme"', en: 'Viral "Breaking News Political Meme" Format' },
      },
      {
        src: '/assets/work/pedjuang-insights-8m.webp',
        caption: { id: 'Bukti Instagram Insights: 8,085,525 Views & 87.6% Non-Followers', en: 'Verified Instagram Insights: 8,085,525 Views & 87.6% Non-Followers' },
      },
      {
        src: '/assets/work/pedjuang-pertamax.webp',
        caption: { id: 'Reel Satire Relatable — POV Pertamax', en: 'Relatable Satire Reel — POV Pertamax' },
      },
      {
        src: '/assets/work/pedjuang-ironi.webp',
        caption: { id: 'Editorial Reels — Ironi Besar Tengah Terjadi di Negeri', en: 'Editorial Reels — Public Commentary Format' },
      },
      {
        src: '/assets/work/pedjuang-panggilan-darurat.webp',
        caption: { id: 'Panggilan Darurat! — High-Urgency Visual Hook', en: 'Emergency Call! — High-Urgency Visual Hook' },
      },
    ],
    summary: {
      id: 'Ngerjain melampaui scope video editor: pegang ide konten, riset isu, desain, editing di CapCut, copywriting caption, sampai review mingguan Instagram Insights untuk akun @podcast_pedjuang.',
      en: 'Operated beyond the official video editor scope—owning ideation, asset research, design, CapCut editing, copywriting, and weekly Instagram Insights reviews for @podcast_pedjuang.',
    },
    challenge: {
      id: 'Akun awalnya punya engagement rendah dan susah nembus audiens baru secara organik di niche opini & politik.',
      en: 'The account initially suffered from low engagement and struggled to break into non-follower organic discovery in the commentary niche.',
    },
    strategy: {
      id: 'Bikin format baru "Breaking News Political Meme" yang nyatuin humor, satire tajam, dan hook emosional (relatability & skepticism) di 3 detik pertama.',
      en: 'Invented the "Breaking News Political Meme" format blending sharp satire, relatable framing, and emotional skepticism inside the first 3 seconds.',
    },
    execution: {
      id: 'Jalankan siklus produksi end-to-end secara agile mengikuti tren harian — mengubah akun pasif jadi ruang diskusi publik yang ramai.',
      en: 'Ran an agile end-to-end daily production loop riding trending news cycles, turning a quiet feed into an active public discussion hub.',
    },
    metrics: [
      { value: '8,085,525', label: { id: 'Total Views (16 Mar–13 Jun 2025)', en: 'Total Views (Mar 16–Jun 13, 2025)' } },
      { value: '+9,000+', label: { id: 'Followers Baru (+25%)', en: 'New Followers (+25%)' } },
      { value: '87.6%', label: { id: 'Views dari Non-Followers', en: 'Non-Follower Views' } },
      { value: '99.4%', label: { id: 'Distribusi via Reels', en: 'Reels Reach Share' } },
    ],
    tools: ['CapCut', 'Viral Format Design', 'Hook Writing', 'Instagram Insights', 'Google Trends'],
    links: [
      { label: 'Featured Viral Post', url: 'https://www.instagram.com/p/DHBAuJGSnXA/' },
      { label: 'POV Pertamax Reel', url: 'https://www.instagram.com/p/DGfcCZ4Sso-/' },
      { label: 'Political Satire #2', url: 'https://www.instagram.com/p/DGVeJ00S53E/' },
      { label: 'Public Commentary #3', url: 'https://www.instagram.com/p/DGRznzUyoYQ/' },
      { label: 'Panggilan Darurat Reel', url: 'https://www.instagram.com/p/DHYOQzLyldO/' },
    ],
  },
  {
    id: 'sg8-social-suite',
    title: 'SG8 Group — Social Media & Reels Architecture',
    subtitle: {
      id: 'Ngerjain 75 dari 117 visual (64%) untuk corporate & national campaign SG8 Group',
      en: 'Delivered 75 of 117 published visuals (64% total output) for SG8 Group’s corporate channels',
    },
    client: 'SG8 Group',
    role: { id: 'Graphic Design Intern', en: 'Graphic Design Intern' },
    year: '2025–2026',
    categories: ['brand', 'corporate', 'social'],
    primaryCategory: 'brand',
    cover: '/assets/work/sg8-reel-bos.webp',
    headlineMetric: '75/117 (64%)',
    accentGradient: 'from-blue-600/35 via-sky-900/40 to-black',
    gallery: [
      {
        src: '/assets/work/sg8-reel-bos.webp',
        caption: { id: 'Cover Reels Relatable Workplace — SG8 Group', en: 'Relatable Workplace Reels Cover — SG8 Group' },
      },
      {
        src: '/assets/work/sg8-reel-solusi.webp',
        caption: { id: 'Satu Solusi Semua Teratasi — Brand Campaign Reel Cover', en: 'One Solution for All — Brand Campaign Reel Cover' },
      },
      {
        src: '/assets/work/sg8-reel-genz.webp',
        caption: { id: 'Gen Z vs Milenial — Engagement Reel Cover', en: 'Gen Z vs Millennial — Engagement Reel Cover' },
      },
      {
        src: '/assets/work/sg8-reel-siap.webp',
        caption: { id: 'SG8 Siap Membantu — Corporate Service Storytelling', en: 'SG8 Ready to Help — Corporate Service Storytelling' },
      },
      {
        src: '/assets/work/sg8-feed-k3.webp',
        caption: { id: 'K3 Bukan Pilihan — Educational Carousel Visual', en: 'Workplace Safety (K3) — Educational Carousel Visual' },
      },
      {
        src: '/assets/work/sg8-feed-hariburuh.webp',
        caption: { id: 'Hari Buruh 1 Mei — National Campaign Key Visual', en: 'Labor Day May 1 — National Campaign Visual' },
      },
      {
        src: '/assets/work/sg8-event-bukber.webp',
        caption: { id: 'Acara Buka Puasa Bersama SG8 Group — Event Banner', en: 'SG8 Group Iftar Gathering — Corporate Event Banner' },
      },
    ],
    summary: {
      id: 'Memproduksi Instagram Feeds, cover Reels, IG Stories interaktif, dan flyer promo secara part-time (jalan bareng Mineski Indonesia) sesuai brand guideline SG8 Group.',
      en: 'Produced Instagram Feeds, Reels covers, interactive Stories, and promotional flyers part-time (concurrent with Mineski Indonesia) aligned to SG8 Group brand guidelines.',
    },
    challenge: {
      id: 'Menjaga tampilan corporate B2B tetap rapi dan profesional, tapi tetap terasa fresh, humanis, dan ramah algoritma di Instagram Reels.',
      en: 'Maintaining strict B2B corporate polish while keeping Instagram Reels vibrant, human, and scroll-stopping.',
    },
    strategy: {
      id: 'Membangun sistem grid biru-putih yang konsisten untuk feed edukasi/hari besar, dipadukan tipografi bold ekspresif buat cover Reels workplace humor.',
      en: 'Built a cohesive blue-and-white visual system for corporate feeds/holidays paired with bold expressive typography for relatable workplace Reels covers.',
    },
    execution: {
      id: 'Handle 75 dari total 117 desain yang tayang (Jan–Jun 2026) secara mandiri dengan ritme cepat dan kualitas tetap terjaga.',
      en: 'Independently shipped 75 of 117 total published designs (Jan–Jun 2026) at high velocity without sacrificing craft.',
    },
    metrics: [
      { value: '75 / 117', label: { id: 'Total Aset Desain Tayang', en: 'Published Visual Assets' } },
      { value: '64%', label: { id: 'Kontribusi Output Tim', en: 'Share of Channel Output' } },
      { value: 'Multi-Format', label: { id: 'Feeds, Reels, Stories & Flyers', en: 'Feeds, Reels, Stories & Flyers' } },
    ],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Brand Systems'],
  },
  {
    id: 'sg8-ai-photoshop',
    title: 'SG8 Group — AI + Photoshop Visual Pipeline',
    subtitle: {
      id: 'Gabungin visual AI-generated dan Adobe Photoshop untuk ilustrasi campaign yang cepat & on-brand',
      en: 'Blending AI-generated illustrations with Adobe Photoshop retouching for rapid corporate storytelling',
    },
    client: 'SG8 Group',
    role: { id: 'Graphic Design Intern', en: 'Graphic Design Intern' },
    year: '2026',
    categories: ['brand', 'corporate'],
    primaryCategory: 'brand',
    cover: '/assets/work/sg8-ai-hq.webp',
    headlineMetric: 'AI × Photoshop',
    accentGradient: 'from-sky-500/30 via-blue-950/60 to-black',
    gallery: [
      {
        src: '/assets/work/sg8-ai-hq.webp',
        caption: { id: 'Ilustrasi Layanan Terpadu SG8 — AI Base + Photoshop Compositing', en: 'SG8 Integrated Workforce Scene — AI Base + Photoshop Compositing' },
      },
      {
        src: '/assets/work/sg8-ai-team.webp',
        caption: { id: 'Komitmen Tim — Konsistensi Seragam & Karakter Corporate', en: 'Team Commitment — Consistent Corporate Uniform & Character Style' },
      },
      {
        src: '/assets/work/sg8-ai-office.webp',
        caption: { id: 'Cleaning & Facility Service — Storyboard Frame', en: 'Facility & Cleaning Service — Storyboard Frame' },
      },
      {
        src: '/assets/work/sg8-ai-delivery.webp',
        caption: { id: 'Courier & Security Operations — Custom Brand Adaptation', en: 'Courier & Security Operations — Custom Brand Adaptation' },
      },
    ],
    summary: {
      id: 'Menggabungkan workflow generative AI dengan finishing presisi di Adobe Photoshop untuk menghasilkan seri ilustrasi karakter SG8 Group tanpa kehilangan akurasi seragam & identitas brand.',
      en: 'Integrated generative AI workflows with precision Adobe Photoshop compositing to craft cohesive SG8 Group character illustrations while keeping uniforms and brand identity accurate.',
    },
    challenge: {
      id: 'Ilustrasi manual dari nol memakan waktu lama untuk kalender sosial media mingguan, sementara hasil AI mentah sering meleset di detail seragam & logo.',
      en: 'Traditional scratch illustration slows down weekly content calendars, while raw AI outputs lack brand uniform consistency and clean logo details.',
    },
    strategy: {
      id: 'Bikin pipeline hybrid: prompt art-direction terstruktur supaya gaya konsisten, lalu dilanjutkan compositing, color matching, dan pemasangan logo presisi di Adobe Photoshop.',
      en: 'Built a hybrid pipeline: structured art-direction prompts for stylistic consistency followed by manual compositing, color grading, and logo integration in Photoshop.',
    },
    execution: {
      id: 'Menghasilkan library scene operasional (office cleaning, driver, courier, teamwork) yang langsung siap pakai buat digital campaign dan corporate deck.',
      en: 'Delivered a reusable library of operational scenes (facility, courier, driver, teamwork) ready for digital campaigns and corporate decks.',
    },
    metrics: [
      { value: '2–3×', label: { id: 'Lebih Cepat Produksi Visual', en: 'Faster Visual Turnaround' } },
      { value: '100%', label: { id: 'On-Brand Seragam & Warna', en: 'On-Brand Uniform Accuracy' } },
    ],
    tools: ['Generative AI Workflow', 'Adobe Photoshop', 'Art Direction', 'Compositing'],
  },
  {
    id: 'emtek-soundrenaline',
    title: 'Soundrenaline — "A New Wave of Adrenaline"',
    subtitle: {
      id: 'Key visual pitch deck & adaptasi digital ads KLY / Vidio untuk festival musik nasional',
      en: 'Pitch deck key visual & KLY / Vidio digital ad adaptations for Indonesia’s iconic music festival',
    },
    client: 'Emtek Digital · Soundrenaline',
    role: { id: 'Creative Marketing Intern', en: 'Creative Marketing Intern' },
    year: '2025',
    categories: ['ads', 'brand'],
    primaryCategory: 'ads',
    cover: '/assets/work/emtek-soundrenaline.webp',
    headlineMetric: 'Pitch Key Visual',
    accentGradient: 'from-blue-500/40 via-lime-400/20 to-black',
    gallery: [
      {
        src: '/assets/work/emtek-soundrenaline.webp',
        caption: { id: 'Soundrenaline — Electric Cobalt & Acid Lime Key Visual', en: 'Soundrenaline — Electric Cobalt & Acid Lime Key Visual' },
      },
    ],
    summary: {
      id: 'Mengembangkan key visual penuh energi untuk pitch proposal Soundrenaline di Emtek Digital serta adaptasi ke format leaderboard, medium rectangle, dan display banner KLY.',
      en: 'Developed high-energy key visuals for Soundrenaline’s pitch proposal at Emtek Digital and adapted them across KLY leaderboard, medium rectangle, and display placements.',
    },
    challenge: {
      id: 'Menangkap energi roadshow 5 kota Soundrenaline (Makassar, Medan, Bandung, Palembang, Jakarta) dalam format digital banner yang padat tapi langsung terbaca.',
      en: 'Capturing Soundrenaline’s multi-city festival energy across compact high-impact digital ad formats with instant legibility.',
    },
    strategy: {
      id: 'Mainkan kontras electric cobalt blue dan acid-lime dengan tipografi bold modular biar langsung break banner blindness di portal berita.',
      en: 'Paired electric cobalt blue with acid-lime liquid gradients and bold modular typography designed to break banner blindness on news portals.',
    },
    execution: {
      id: 'Menyusun paket visual pitch deck siap presentasi mencakup multi-rasio iklan KLY (Liputan6.com & Kapanlagi.com).',
      en: 'Delivered presentation-ready pitch mockups spanning multiple KLY network banner specs (Liputan6.com & Kapanlagi.com).',
    },
    metrics: [
      { value: '5 Cities', label: { id: 'Skala Festival Roadshow', en: 'Festival Roadshow Scope' } },
      { value: 'KLY + Vidio', label: { id: 'Adaptasi Multi-Format Ads', en: 'Multi-Format Ad Suite' } },
    ],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Pitch Deck Visuals', 'Digital Ad Specs'],
  },
  {
    id: 'emtek-xl-prioritas',
    title: 'XL Prioritas eSIM — Digital Banner Suite',
    subtitle: {
      id: 'Key visual elegan & adaptasi multi-banner untuk pitch proposal XL Prioritas',
      en: 'Sleek executive key visual & multi-size KLY banner suite for XL Prioritas eSIM pitch',
    },
    client: 'Emtek Digital · XL Prioritas',
    role: { id: 'Creative Marketing Intern', en: 'Creative Marketing Intern' },
    year: '2025',
    categories: ['ads', 'corporate'],
    primaryCategory: 'ads',
    cover: '/assets/work/emtek-xl-prioritas.webp',
    headlineMetric: 'Multi-Format KLY',
    accentGradient: 'from-amber-700/30 via-slate-900/60 to-black',
    gallery: [
      {
        src: '/assets/work/emtek-xl-prioritas.webp',
        caption: { id: 'eSIM XL Prioritas "Keeps You Moving" — Executive Digital Banner', en: 'eSIM XL Prioritas "Keeps You Moving" — Executive Digital Banner' },
      },
    ],
    summary: {
      id: 'Merancang key visual premium dan adaptasi penempatan iklan portal untuk proposal campaign eSIM XL Prioritas bareng tim Creative Marketing Emtek Digital.',
      en: 'Designed premium key visuals and multi-ratio portal placements for the XL Prioritas eSIM pitch deck with Emtek Digital’s Creative Marketing team.',
    },
    challenge: {
      id: 'Menampilkan kesan premium dan mobilitas tinggi produk eSIM di berbagai ukuran banner sempit tanpa bikin hierarki pesan berantakan.',
      en: 'Communicating premium mobility for eSIM across ultra-wide and square ad slots without losing typographic hierarchy.',
    },
    strategy: {
      id: 'Pakai palet dark-gold eksekutif dengan elemen eSIM ikonik dan headline tajam "eSIM XL PRIORITAS keeps you moving".',
      en: 'Used an executive dark-gold palette anchored by an iconic eSIM badge and crisp headline "eSIM XL PRIORITAS keeps you moving".',
    },
    execution: {
      id: 'Adaptasi aset ke leaderboard, masthead web, dan display slots di seluruh jaringan KLY.',
      en: 'Adapted the hero visual cleanly into leaderboard, masthead, and display slots across the KLY publisher network.',
    },
    metrics: [
      { value: '5+ Ratios', label: { id: 'Adaptasi Ukuran Ads KLY', en: 'KLY Ad Ratio Variants' } },
      { value: 'Telco Pitch', label: { id: 'Proposal Klien Nasional', en: 'National Client Proposal' } },
    ],
    tools: ['Adobe Photoshop', 'Digital Media Specs', 'Key Visual Adaptation'],
  },
  {
    id: 'emtek-vidio-fmcg',
    title: 'Vidio L-Frame & FMCG Pitch Visuals',
    subtitle: {
      id: 'Adaptasi iklan OTT Vidio (L-Frame, ticker tape) & key visual untuk Indofood, Collagena, OB Herbal & Lervia',
      en: 'Vidio OTT ad adaptations (L-Frame, ticker tape) & pitch visuals for Indofood, Collagena, OB Herbal & Lervia',
    },
    client: 'Emtek Digital · Vidio & KLY Network',
    role: { id: 'Creative Marketing Intern', en: 'Creative Marketing Intern' },
    year: '2025',
    categories: ['ads'],
    primaryCategory: 'ads',
    cover: '/assets/work/emtek-ob-herbal-lframe.webp',
    headlineMetric: '6+ Big Brands',
    accentGradient: 'from-emerald-600/25 via-blue-950/60 to-black',
    gallery: [
      {
        src: '/assets/work/emtek-ob-herbal-lframe.webp',
        caption: { id: 'OB Herbal (Deltomed) — Vidio OTT L-Frame & Ticker Tape Overlay', en: 'OB Herbal (Deltomed) — Vidio OTT L-Frame & Ticker Tape Overlay' },
      },
      {
        src: '/assets/work/emtek-enaak.webp',
        caption: { id: 'Indofood Enaak — Key Visual & Portal Leaderboard', en: 'Indofood Enaak — Key Visual & Portal Leaderboard' },
      },
      {
        src: '/assets/work/emtek-collagena.webp',
        caption: { id: 'Collagena "Susu Awet Muda" — Display & Skyscraper Suite', en: 'Collagena — Display & Skyscraper Ad Suite' },
      },
      {
        src: '/assets/work/emtek-lervia.webp',
        caption: { id: 'Lervia — Vertical Portrait Banner Adaptation', en: 'Lervia — Vertical Portrait Banner Adaptation' },
      },
    ],
    summary: {
      id: 'Mengembangkan key visual pitch deck serta adaptasi format iklan OTT Vidio (L-Frame, preroll, midroll, ticker tape) dan banner KLY untuk deretan brand FMCG nasional.',
      en: 'Created pitch deck key visuals and Vidio OTT ad adaptations (L-Frame, preroll, midroll, ticker tape) alongside KLY banner placements for major Indonesian FMCG brands.',
    },
    challenge: {
      id: 'Tiap brand FMCG punya karakter audiens berbeda (kesehatan, beauty, keluarga, kuliner) dengan aturan safe-zone ketat di video player Vidio.',
      en: 'Each FMCG client carried distinct brand guidelines (wellness, beauty, family, culinary) paired with strict Vidio player safe-zone specs.',
    },
    strategy: {
      id: 'Memaksimalkan keterbacaan produk dan CTA di area L-Frame yang sempit tanpa mengganggu kenyamanan penonton di Vidio.',
      en: 'Maximized product visibility and CTA clarity inside tight L-Frame borders while keeping viewer immersion intact on Vidio.',
    },
    execution: {
      id: 'Eksekusi adaptasi banner statis hingga konversi materi video ke format GIF siap pakai untuk sales pitch Emtek Digital.',
      en: 'Executed static banner suites and video-to-GIF conversions supporting Emtek Digital’s commercial sales proposals.',
    },
    metrics: [
      { value: '6+ Brands', label: { id: 'Indofood, Lervia, Collagena, OB Herbal+', en: 'Indofood, Lervia, Collagena, OB Herbal+' } },
      { value: 'OTT + KLY', label: { id: 'L-Frame, Preroll, Ticker & Banner', en: 'L-Frame, Preroll, Ticker & Banner' } },
    ],
    tools: ['Adobe Photoshop', 'After Effects / GIF', 'Vidio OTT Ad Specs', 'KLY Placements'],
  },
  {
    id: 'sera-trac-makassar',
    title: 'TRAC Jelajah Makassar — B2C Campaign',
    subtitle: {
      id: 'Key visual omnichannel campaign (social media, WA/Email blast, billboard) untuk TRAC Astra',
      en: 'Omnichannel B2C campaign visuals (social, WA/Email blast, billboard) for TRAC (Member of Astra)',
    },
    client: 'PT Serasi Autoraya (SERA) · Member of Astra',
    role: { id: 'Marketing Communication Design Intern', en: 'Marketing Communication Design Intern' },
    year: '2025',
    categories: ['corporate', 'brand', 'ads'],
    primaryCategory: 'corporate',
    cover: '/assets/work/sera-trac-makassar-1.webp',
    headlineMetric: 'Omnichannel B2C',
    accentGradient: 'from-blue-500/35 via-sky-900/50 to-black',
    gallery: [
      {
        src: '/assets/work/sera-trac-makassar-1.webp',
        caption: { id: 'TRAC Jelajah Makassar — Main Promo Visual (Mulai 250rb)', en: 'TRAC Jelajah Makassar — Main Promo Visual' },
      },
      {
        src: '/assets/work/sera-trac-makassar-2.webp',
        caption: { id: 'Carousel Key Visual — Pilihan Armada & Destinasi', en: 'Carousel Key Visual — Fleet Lineup & Destination' },
      },
      {
        src: '/assets/work/sera-trac-makassar-story.webp',
        caption: { id: 'Vertical Story & WA Blast — TRACToGo App Conversion', en: 'Vertical Story & WA Blast — TRACToGo App Conversion' },
      },
      {
        src: '/assets/work/sera-trac-billboard.webp',
        caption: { id: 'Adaptasi OOH / Billboard Bandara & Area Publik', en: 'Out-of-Home Billboard & Public Display Adaptation' },
      },
    ],
    summary: {
      id: 'Merancang key visual utama dan materi turunan campaign "TRAC Jelajah Makassar" untuk mendorong booking rental mobil lewat aplikasi TRACToGo.',
      en: 'Designed the hero key visual and derivative omnichannel assets for the "TRAC Jelajah Makassar" campaign driving bookings on the TRACToGo app.',
    },
    challenge: {
      id: 'Memadukan kredibilitas corporate Astra dengan vibe liburan Makassar yang hangat dan langsung mendorong download aplikasi.',
      en: 'Balancing Astra Group’s corporate trust with warm, upbeat Makassar travel vibes that drive immediate app conversions.',
    },
    strategy: {
      id: 'Menonjolkan warna biru khas TRAC dengan elemen pantai/landmark lokal, harga promo jelas, dan CTA aplikasi TRACToGo di semua touchpoint.',
      en: 'Anchored TRAC’s signature royal blue with local coastal landmarks, high-contrast pricing anchors, and consistent TRACToGo app CTAs.',
    },
    execution: {
      id: 'Menurunkan satu visual system ke IG feed, IG Story, web banner, materi WA/email blast, hingga OOH display.',
      en: 'Rolled out one unified visual system across Instagram feeds, Stories, web banners, WhatsApp/email blasts, and OOH displays.',
    },
    metrics: [
      { value: '6+ Touchpoints', label: { id: 'IG, Story, WA Blast, Email & OOH', en: 'IG, Story, WA Blast, Email & OOH' } },
      { value: 'Astra Group', label: { id: 'Brand TRAC & TRACToGo', en: 'TRAC & TRACToGo Brands' } },
    ],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Campaign Key Visual', 'CRM Blast Design'],
  },
  {
    id: 'sera-selog-fleet',
    title: 'SELOG 16th Anniversary & TRAC Bus Livery',
    subtitle: {
      id: 'Desain logo HUT ke-16 SELOG, fleet branding TRAC Bus & aktivasi kantor SERA',
      en: 'SELOG 16th Anniversary logo identity, TRAC Bus fleet technical livery & corporate branding',
    },
    client: 'PT Serasi Autoraya (SERA) · Member of Astra',
    role: { id: 'Marketing Communication Design Intern', en: 'Marketing Communication Design Intern' },
    year: '2025',
    categories: ['corporate', 'brand'],
    primaryCategory: 'corporate',
    cover: '/assets/work/sera-trac-bus-livery-1.webp',
    headlineMetric: 'Identity & Fleet',
    accentGradient: 'from-sky-600/30 via-indigo-950/60 to-black',
    gallery: [
      {
        src: '/assets/work/sera-trac-bus-livery-1.webp',
        caption: { id: 'Spesifikasi Teknis Branding Armada TRAC Bus (Sisi & Depan)', en: 'TRAC Bus Fleet Livery Technical Spec (Side & Front)' },
      },
      {
        src: '/assets/work/sera-trac-bus-livery-2.webp',
        caption: { id: 'Blueprint Proporsi Livery & Penempatan Identitas Unit', en: 'Livery Proportion Blueprint & Fleet Identity Placement' },
      },
      {
        src: '/assets/work/sera-selog-16th.webp',
        caption: { id: 'Logo Ulang Tahun ke-16 SELOG — "Build The Future"', en: 'SELOG 16th Anniversary Logo — "Build The Future"' },
      },
      {
        src: '/assets/work/sera-office-wall.webp',
        caption: { id: 'Wall Branding Kantor & Merchandise Corporate SERA', en: 'Corporate Office Wall Branding & Merchandise' },
      },
    ],
    summary: {
      id: 'Merancang logo resmi ulang tahun ke-16 SELOG ("Build The Future"), dokumen spesifikasi teknis livery armada TRAC Bus, serta aplikasi wall branding dan corporate merchandise.',
      en: 'Designed the official SELOG 16th Anniversary logo ("Build The Future"), technical fleet branding specifications for TRAC Bus units, plus office wall graphics and merchandise.',
    },
    challenge: {
      id: 'Desain identitas fisik seperti livery bus dan logo anniversary butuh presisi proporsi teknis tinggi supaya aman saat masuk tahap produksi lapangan.',
      en: 'Physical brand applications like full bus liveries and anniversary logos require tight technical proportions for error-free print and fabrication.',
    },
    strategy: {
      id: 'Menggabungkan angka 16 dengan elemen pita logistik dinamis biru SELOG serta menyusun buku spesifikasi multi-sudut untuk eksekusi karoseri.',
      en: 'Integrated dynamic ribbon geometry into the "16th" SELOG blue mark and prepared multi-angle fleet technical guides for body-shop production.',
    },
    execution: {
      id: 'Menghasilkan aset vektor presisi siap cetak untuk identitas HUT SELOG, manual livery TRAC Bus, brosur B2B, dan dekorasi workspace SERA.',
      en: 'Delivered print-ready vector systems for SELOG’s anniversary rollout, TRAC Bus livery specs, B2B brochures, and SERA workspace visuals.',
    },
    metrics: [
      { value: '16th Logo', label: { id: 'Identitas Resmi SELOG 2025', en: 'Official SELOG 2025 Mark' } },
      { value: 'Fleet Spec', label: { id: 'Manual Livery Unit TRAC Bus', en: 'TRAC Bus Livery Manual' } },
    ],
    tools: ['Adobe Illustrator', 'Logo Design', 'Technical Fleet Livery', 'Print Production'],
  },
];

export const HERO_RIBBON_CARDS = [
  { projectId: 'mpl-indonesia-s17', image: '/assets/work/mpl-no-more-undefeated.webp', tag: 'MPL ID S17', metric: '3.01B+ Reach' },
  { projectId: 'mpl-s18-wrapped', image: '/assets/work/mpl-s18-wrapped-1.webp', tag: 'MPL S18 Surabaya', metric: '2.41B+ Views' },
  { projectId: 'msc-2024-global', image: '/assets/work/msc-intl-trophies.webp', tag: 'MLBB MSC 2024', metric: '+65K Followers' },
  { projectId: 'emtek-soundrenaline', image: '/assets/work/emtek-soundrenaline.webp', tag: 'Soundrenaline', metric: 'Emtek Digital' },
  { projectId: 'podcast-pedjuang', image: '/assets/work/pedjuang-viral-cover.webp', tag: 'Podcast Pedjuang', metric: '8.08M Views' },
  { projectId: 'mpl-s17-wrapped', image: '/assets/work/mpl-wrapped-1.webp', tag: 'MPL S17 Wrapped', metric: '4.00B+ Impr.' },
  { projectId: 'ewc-2026-mlbb', image: '/assets/work/ewc-new-grand-finals.webp', tag: 'MSC at EWC 2026', metric: 'Global Stage' },
  { projectId: 'sg8-social-suite', image: '/assets/work/sg8-reel-bos.webp', tag: 'SG8 Group', metric: '64% Output' },
  { projectId: 'sera-trac-makassar', image: '/assets/work/sera-trac-makassar-1.webp', tag: 'TRAC Astra', metric: 'B2C Campaign' },
  { projectId: 'sg8-ai-photoshop', image: '/assets/work/sg8-ai-hq.webp', tag: 'AI × Photoshop', metric: 'SG8 Visuals' },
  { projectId: 'sera-selog-fleet', image: '/assets/work/sera-trac-bus-livery-1.webp', tag: 'TRAC Fleet', metric: 'SERA Astra' },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'mineski-id',
    group: 'social',
    role: 'Social Media Officer',
    company: 'Mineski Indonesia',
    period: { id: 'Maret 2026 – Sekarang (Kontrak)', en: 'March 2026 – Present (Contract)' },
    badge: { id: '4.7B+ Reach · 6.41B+ Views', en: '4.7B+ Reach · 6.41B+ Views' },
    highlights: [
      {
        id: 'Berkontribusi pada produksi konten end-to-end MLBB Esports ID lintas empat platform (Instagram, TikTok, Facebook, YouTube), mencakup konten Narrative (visual/carousel) dan Dynamic (video/Reels) bareng graphic designer & video editor, serta menulis caption bilingual (ID & EN).',
        en: 'Contributed to end-to-end MLBB Esports ID content production across four platforms (Instagram, TikTok, Facebook, YouTube) covering Narrative (visual/carousel) and Dynamic (video/Reels) alongside designers & editors, plus bilingual (ID & EN) copywriting.',
      },
      {
        id: 'Mendukung content planning & eksekusi untuk 5 turnamen utama MLBB Esports ID: MPL Indonesia S17, Asian Games 2026 Qualifier, MWI at EWC 2026, MSC at EWC 2026, dan MPL Indonesia S18.',
        en: 'Supported content planning and execution across five flagship MLBB Esports ID tournaments: MPL Indonesia S17, Asian Games 2026 Qualifier, MWI & MSC at EWC 2026, and MPL Indonesia S18.',
      },
      {
        id: 'Berkontribusi pada capaian lintas platform MPL Indonesia S17 (6,498 post): 3.01B+ Reach, 4.00B+ Impressions, 144.6M+ Engagement, dan ER 4.80% (khusus Instagram 883.5M+ Reach & ER 5.43%).',
        en: 'Contributed to cross-platform MPL Indonesia S17 results (6,498 posts): 3.01B+ Reach, 4.00B+ Impressions, 144.6M+ Engagement, and 4.80% ER (Instagram alone: 883.5M+ Reach & 5.43% ER).',
      },
      {
        id: 'Menangani eksekusi konten hingga seri penutup Wrapped “Kembali ke Surabaya” pada MPL Indonesia S18 (6,032 post): 1.69B+ Reach, 2.41B+ Views, 78.9M+ Engagement, dan ER 4.66% — dengan kenaikan ER TikTok dari 4.41% ke 4.69% serta Facebook dari 10.39% ke 10.45%.',
        en: 'Handled content execution through the closing “Back to Surabaya” Wrapped series on MPL Indonesia S18 (6,032 posts): 1.69B+ Reach, 2.41B+ Views, 78.9M+ Engagement, and 4.66% ER — lifting TikTok ER from 4.41% to 4.69% and Facebook from 10.39% to 10.45%.',
      },
    ],
  },
  {
    id: 'mineski-global',
    group: 'social',
    role: 'Freelance Social Media Officer',
    company: 'Mineski Global',
    period: { id: 'Juni 2024 – Agustus 2024', en: 'June 2024 – August 2024' },
    badge: { id: '+65K Global Followers', en: '+65K Global Followers' },
    highlights: [
      {
        id: 'Pegang content strategy & eksekusi harian akun @mlbbesports_official selama MLBB MSC 2024, mulai dari roster announcement, jadwal match, sampai highlight gameplay player.',
        en: 'Owned daily content strategy and execution for @mlbbesports_official during MLBB MSC 2024 covering roster reveals, match schedules, and player gameplay highlights.',
      },
      {
        id: 'Merancang seri carousel profil player MSC 2024 yang mengubah storyline turnamen jadi format shareable, membantu pertumbuhan +65,000 followers selama event.',
        en: 'Designed player-profile carousel series turning tournament storylines into shareable formats, helping grow the account by +65,000 followers during the event.',
      },
      {
        id: 'Kolaborasi real-time bareng desainer dan video editor untuk produksi aset visual sesuai tempo pertandingan live.',
        en: 'Collaborated real-time with designers and video editors to produce live tournament visual assets.',
      },
    ],
  },
  {
    id: 'sigma-works',
    group: 'social',
    role: 'Video Editor Intern (Content Strategist & Owner)',
    company: 'Sigma Works',
    period: { id: 'Januari 2025 – Juni 2025', en: 'January 2025 – June 2025' },
    badge: { id: '8.08M Views · 87.6% Non-Followers', en: '8.08M Views · 87.6% Non-Followers' },
    highlights: [
      {
        id: 'Berperan lintas fungsi melampaui scope video editor — pegang desain, produksi video, ide konten, dan copywriting caption secara end-to-end.',
        en: 'Operated as cross-functional content owner beyond official video editor duties—leading ideation, design, editing, and copywriting end-to-end.',
      },
      {
        id: 'Menciptakan format konten “Breaking News Political Meme” dari konsep sampai eksekusi, tembus 8 juta+ views dalam 3 bulan (16 Maret–13 Juni 2025).',
        en: 'Created the viral “Breaking News Political Meme” format from concept to execution, generating 8M+ views in 3 months (Mar 16–Jun 13, 2025).',
      },
      {
        id: 'Menumbuhkan akun @podcast_pedjuang sebesar 9,000+ followers (+25%) dalam 1 kuartal, dengan 87.6% views berasal dari non-followers.',
        en: 'Grew @podcast_pedjuang by 9,000+ followers (+25%) in a single quarter with 87.6% of views coming from non-followers.',
      },
      {
        id: 'Handle siklus produksi penuh: creative brief, riset aset, desain, editing di CapCut, hingga evaluasi mingguan lewat Instagram Insights.',
        en: 'Managed full production cycles: creative briefs, asset research, CapCut editing, and weekly performance evaluation via Instagram Insights.',
      },
    ],
  },
  {
    id: 'sg8-group',
    group: 'design',
    role: 'Graphic Design Intern',
    company: 'SG8 Group',
    period: { id: 'Desember 2025 – Juni 2026 (Part-Time)', en: 'December 2025 – June 2026 (Part-Time)' },
    badge: { id: '75/117 Visuals (64%)', en: '75/117 Visuals (64%)' },
    highlights: [
      {
        id: 'Memproduksi Instagram Feeds, cover Reels, IG Stories interaktif, dan flyer promo untuk corporate & national campaign sesuai brand guideline SG8 Group (jalan paralel bareng Mineski Indonesia).',
        en: 'Produced Instagram Feeds, Reels covers, interactive Stories, and promotional flyers for corporate & national campaigns (concurrent with Mineski Indonesia).',
      },
      {
        id: 'Mengerjakan 75 dari total 117 visual (64%) yang tayang di social media SG8 Group periode Januari–Juni 2026.',
        en: 'Delivered 75 of 117 total published visual designs (64%) on SG8 Group’s social channels between January and June 2026.',
      },
      {
        id: 'Mengintegrasikan AI-generated visuals ke workflow Adobe Photoshop buat mempercepat produksi kreatif tanpa menurunkan kualitas brand.',
        en: 'Integrated AI-generated visuals into Adobe Photoshop workflows to accelerate creative output while maintaining high brand quality.',
      },
    ],
  },
  {
    id: 'emtek-digital',
    group: 'design',
    role: 'Creative Marketing Intern',
    company: 'Emtek Digital',
    period: { id: 'September 2025 – November 2025', en: 'September 2025 – November 2025' },
    badge: { id: 'Vidio OTT & KLY Network', en: 'Vidio OTT & KLY Network' },
    highlights: [
      {
        id: 'Mengembangkan key visual pitch deck untuk proposal ke brand besar: Indofood, Lervia, XL Prioritas, Soundrenaline, Collagena, dan OB Herbal.',
        en: 'Developed pitch deck key visuals supporting commercial proposals for Indofood, Lervia, XL Prioritas, Soundrenaline, Collagena, and OB Herbal.',
      },
      {
        id: 'Mengadaptasi key visual ke berbagai format iklan Vidio (L-Frame, preroll, midroll, ticker tape) dan banner placement di jaringan KLY (Liputan6.com, Kapanlagi.com).',
        en: 'Adapted key visuals across Vidio OTT ad formats (L-Frame, preroll, midroll, ticker tape) and banner placements across KLY (Liputan6.com, Kapanlagi.com).',
      },
    ],
  },
  {
    id: 'sera-astra',
    group: 'design',
    role: 'Marketing Communication Design Intern',
    company: 'PT Serasi Autoraya (SERA) — Member of Astra',
    period: { id: 'April 2025 – Juli 2025', en: 'April 2025 – July 2025' },
    badge: { id: 'TRAC & SELOG', en: 'TRAC & SELOG' },
    highlights: [
      {
        id: 'Memproduksi materi marketing B2B & B2C untuk brand TRAC, TRAC To Go, dan SELOG — termasuk key visual campaign “TRAC Jelajah Makassar” dan materi WA/email blast.',
        en: 'Produced B2B and B2C marketing collateral for TRAC, TRAC To Go, and SELOG, including the “TRAC Jelajah Makassar” campaign and WA/email blasts.',
      },
      {
        id: 'Merancang logo HUT ke-16 SELOG dan spesifikasi teknis fleet branding untuk unit TRAC Bus.',
        en: 'Designed SELOG’s 16th Anniversary logo and technical fleet branding specifications for TRAC Bus units.',
      },
    ],
  },
  {
    id: 'himperaktif',
    group: 'organization',
    role: 'Social Media Manager',
    company: 'HIMPERAKTIF — Himpunan Mahasiswa Periklanan PoliMedia Jakarta',
    period: { id: 'Februari 2023 – Februari 2025', en: 'February 2023 – February 2025' },
    badge: { id: '90+ Posts · 40K+ Reach', en: '90+ Posts · 40K+ Reach' },
    highlights: [
      {
        id: 'Mengarahkan content strategy untuk 90+ post & Reels Instagram, mendorong 300+ followers baru dan 40,000+ account reach dalam satu kuartal.',
        en: 'Directed content strategy across 90+ Instagram posts and Reels, driving 300+ new followers and 40,000+ accounts reached in a single quarter.',
      },
      {
        id: 'Menyusun dan menerapkan brand visual guideline satu tahun bareng tim desain grafis agar tampilan visual konsisten.',
        en: 'Created and rolled out a one-year visual guideline with the design team, standardizing brand presentation across every touchpoint.',
      },
    ],
  },
];

export const SKILLS = {
  strategy: [
    'Content Strategy',
    'Content Creation (IG, TikTok, FB, YouTube)',
    'Bilingual Copywriting (ID / EN)',
    'Community Engagement',
    'Instagram Insights',
    'Google Trends',
    'Data Storytelling',
  ],
  production: [
    'Adobe Premiere Pro',
    'Adobe After Effects',
    'CapCut',
    'Adobe Photoshop',
    'Adobe Illustrator',
    'Canva',
    'AI × Photoshop Pipeline',
  ],
  languages: [
    { name: 'Bahasa Indonesia', level: { id: 'Native', en: 'Native' } },
    { name: 'English', level: { id: 'Professional Working Proficiency', en: 'Professional Working Proficiency' } },
  ],
};

export const MOBILE_CHANNELS: MobileChannel[] = [
  {
    id: 'mpl-id',
    handle: '@mpl.id.official',
    name: 'MPL Indonesia S17 & S18',
    verified: true,
    followers: '4.7B+ Reach',
    tagline: { id: 'Cross-Platform Storytelling · S17 & S18', en: 'Cross-Platform Storytelling · S17 & S18' },
    accent: 'from-blue-500 to-indigo-600',
    posts: [
      {
        image: '/assets/work/mpl-s18-wrapped-1.webp',
        title: 'KEMBALI KE SURABAYA · MPL ID S18',
        format: 'Carousel',
        caption: {
          id: 'Sejarah baru tercipta di Kota Pahlawan! 2.41B+ views, 1.69B+ reach, 75.8M+ jam ditonton, dan 60,872+ pengunjung Playoffs Surabaya. Matur nuwun! 💙🏆',
          en: 'New history written in Surabaya! 2.41B+ views, 1.69B+ reach, 75.8M+ hours watched, and 60,872+ Surabaya Playoffs attendees. Matur nuwun! 💙🏆',
        },
        likes: '238K',
        reach: '6.4M',
      },
      {
        image: '/assets/work/mpl-no-more-undefeated.webp',
        title: 'NO MORE UNDEFEATED!',
        format: 'Carousel',
        caption: {
          id: 'Rekor kemenangan sempurna 100% milik ONIC & TLID resmi berakhir di Week 3! Siapa paling konsisten musim ini? 🔥',
          en: 'The 100% unbeaten streak officially ended in Week 3! Who holds the throne this season? 🔥',
        },
        likes: '184K',
        reach: '4.2M',
      },
      {
        image: '/assets/work/mpl-wrapped-2.webp',
        title: '4.00B+ IMPRESSIONS · S17',
        format: 'Carousel',
        caption: {
          id: 'Miliaran views lintas IG, TikTok, FB & YouTube jadi bukti nyata masifnya energi komunitas MPL Indonesia! 🏆',
          en: 'Billions of views across IG, TikTok, FB & YouTube proving the unstoppable energy of the MPL ID community! 🏆',
        },
        likes: '246K',
        reach: '6.8M',
      },
      {
        image: '/assets/work/ewc-new-grand-finals.webp',
        title: 'NEW GRAND FINALS · EWC 2026',
        format: 'Story',
        caption: {
          id: 'Panggung dunia menanti. Babak baru sejarah Mobile Legends dimulai di Esports World Cup 2026.',
          en: 'The world stage awaits. A new chapter of Mobile Legends history begins at Esports World Cup 2026.',
        },
        likes: '192K',
        reach: '5.1M',
      },
    ],
  },
  {
    id: 'pedjuang',
    handle: '@podcast_pedjuang',
    name: 'Podcast Pedjuang',
    verified: false,
    followers: '8.08M+ Views',
    tagline: { id: 'Breaking News Political Meme · 87.6% Non-Followers', en: 'Breaking News Political Meme · 87.6% Non-Followers' },
    accent: 'from-rose-500 to-blue-600',
    posts: [
      {
        image: '/assets/work/pedjuang-viral-cover.webp',
        title: 'Breaking News Political Meme',
        format: 'Reel',
        caption: {
          id: 'Format hook satire berita 3 detik yang memicu ribuan komentar dan share organik ke non-followers.',
          en: '3-second breaking-news satire hook driving thousands of comments and organic shares to non-followers.',
        },
        likes: '112K',
        reach: '2.9M',
      },
      {
        image: '/assets/work/pedjuang-insights-8m.webp',
        title: 'Verified IG Insights (90 Days)',
        format: 'Insights',
        caption: {
          id: '8,085,525 views dalam 3 bulan — 87.6% datang dari non-followers dan 99.4% didorong Reels.',
          en: '8,085,525 views in 90 days — 87.6% from non-followers and 99.4% powered by Reels.',
        },
        likes: '+9K Foll',
        reach: '8.08M',
      },
      {
        image: '/assets/work/pedjuang-pertamax.webp',
        title: 'POV Satire Relatable',
        format: 'Reel',
        caption: {
          id: 'Ngubah keresahan publik sehari-hari jadi komedi tajam yang langsung relatable dan gampang di-share.',
          en: 'Turning everyday public frustration into sharp relatable satire audiences instantly share.',
        },
        likes: '89K',
        reach: '1.8M',
      },
    ],
  },
  {
    id: 'msc-2024',
    handle: '@mlbbesports_official',
    name: 'MLBB MSC 2024 Global',
    verified: true,
    followers: '+65K Gained',
    tagline: { id: 'Global Tournament Feed & Reels', en: 'Global Tournament Feed & Reels' },
    accent: 'from-cyan-500 to-blue-700',
    posts: [
      {
        image: '/assets/work/msc-reel-top3.webp',
        title: 'TOP 3 PLAYERS · MSC 2024',
        format: 'Reel',
        caption: {
          id: 'Highlight performa tiga bintang paling berdampak di tiap role selama MSC 2024 Riyadh.',
          en: 'Spotlighting the top 3 highest-impact stars in each role during MSC 2024 Riyadh.',
        },
        likes: '134K',
        reach: '3.1M',
      },
      {
        image: '/assets/work/msc-intl-trophies.webp',
        title: 'INTERNATIONAL TROPHIES',
        format: 'Carousel',
        caption: {
          id: 'Perbandingan sejarah trofi dunia lintas region — memicu diskusi seru fans global di kolom komentar.',
          en: 'Cross-region international trophy history sparking passionate global fan debate in the comments.',
        },
        likes: '168K',
        reach: '3.7M',
      },
      {
        image: '/assets/work/msc-reel-top10.webp',
        title: 'TOP 10 PLAYS · KNOCKOUT',
        format: 'Reel',
        caption: {
          id: 'Kompilasi 10 momen mekanik paling pecah di fase Knockout Stage MSC 2024.',
          en: 'Fast-paced compilation of the 10 most explosive mechanical plays from MSC 2024 Knockouts.',
        },
        likes: '149K',
        reach: '2.6M',
      },
    ],
  },
  {
    id: 'sg8',
    handle: '@sg8group',
    name: 'SG8 Group',
    verified: false,
    followers: '75/117 Visuals',
    tagline: { id: '64% Total Output · Corporate & Reels', en: '64% Total Output · Corporate & Reels' },
    accent: 'from-sky-500 to-blue-800',
    posts: [
      {
        image: '/assets/work/sg8-reel-bos.webp',
        title: 'Workplace Humor Reels',
        format: 'Reel',
        caption: {
          id: 'Cover Reels ekspresif yang bikin akun corporate B2B terasa hidup, relatable, dan nyambung sama audiens muda.',
          en: 'Expressive Reels covers giving a B2B corporate brand a lively, relatable human personality.',
        },
        likes: '4.8K',
        reach: '145K',
      },
      {
        image: '/assets/work/sg8-reel-genz.webp',
        title: 'GEN Z VS MILENIAL',
        format: 'Reel',
        caption: {
          id: 'Angkat dinamika kantor lintas generasi jadi konten high-engagement sesuai brand color SG8.',
          en: 'Turning cross-generational office dynamics into high-engagement Reels aligned with SG8 brand colors.',
        },
        likes: '6.2K',
        reach: '198K',
      },
      {
        image: '/assets/work/sg8-feed-k3.webp',
        title: 'K3 BUKAN PILIHAN',
        format: 'Carousel',
        caption: {
          id: 'Edukasi standar K3 operasional dikemas bersih dalam sistem grid biru khas SG8 Group.',
          en: 'Operational safety education packaged cleanly inside SG8 Group’s signature blue grid system.',
        },
        likes: '2.1K',
        reach: '64K',
      },
    ],
  },
];

export const BLOG_NOTES: BlogNote[] = [
  {
    id: 'note-mpl-988m',
    slug: 'mpl-indonesia-s17-s18-content-engine',
    category: { id: 'Esports Strategy', en: 'Esports Strategy' },
    date: 'Jun 2026',
    readTime: '4 min read',
    metricBadge: '4.7B+ Reach · S17 & S18',
    cover: '/assets/work/mpl-no-more-undefeated.webp',
    title: {
      id: 'Di Balik Mesin Konten MPL ID S17 & S18: Narrative vs Dynamic untuk 4.7B+ Reach',
      en: 'Inside the MPL ID S17 & S18 Content Engine: Narrative vs. Dynamic at 4.7B+ Reach',
    },
    excerpt: {
      id: 'Bagaimana pembagian konten berbasis data (Narrative) dan momentum video cepat (Dynamic) menjaga ER lintas platform stabil di ~4.7% sepanjang dua musim.',
      en: 'How splitting statistical storytelling (Narrative) and fast-tempo video (Dynamic) kept cross-platform ER steady around ~4.7% across two consecutive seasons.',
    },
    sections: [
      {
        heading: { id: '1. Data Tanpa Emosi Cuma Jadi Angka', en: '1. Raw Stats Without Emotion Stay Ignored' },
        body: {
          id: 'Di esports, tiap match menghasilkan ratusan angka: KDA, win streak, peluang playoff, sampai head-to-head. Kuncinya bukan posting semua data, tapi nemuin satu ketegangan emosional di balik angkanya — misalnya rekor 100% tak terkalahkan yang pecah atau kepulangan bersejarah ke Surabaya.',
          en: 'Every esports match generates hundreds of numbers: KDA, win streaks, playoff odds, and head-to-head histories. The unlock isn’t posting every stat—it’s isolating one emotional tension inside the numbers, like an undefeated streak snapping or a historic return to Surabaya.',
        },
      },
      {
        heading: { id: '2. Sistem Dua Jalur: Narrative & Dynamic', en: '2. Dual-Track System: Narrative & Dynamic' },
        body: {
          id: 'Konten Narrative (visual & carousel) membangun kedalaman cerita buat narik Save & Share, sedangkan konten Dynamic (Reels & TikTok) menangkap adrenalin reaksi live. Di S18, kurasi TikTok yang lebih ketat justru menaikkan ER dari 4.41% ke 4.69%, sementara Facebook tetap konsisten di atas 10.4% ER.',
          en: 'Narrative formats (visuals & carousels) build story depth that earns Saves & Shares, while Dynamic formats (Reels & TikTok) capture live adrenaline. In S18, sharper TikTok curation lifted ER from 4.41% to 4.69%, while Facebook stayed consistently above 10.4% ER.',
        },
      },
    ],
    takeaways: [
      { id: 'Mulai dari konflik atau milestone, bukan sekadar papan skor.', en: 'Lead with rivalry or milestone tension, never just a bare scoreboard.' },
      { id: 'Tutup caption bilingual dengan pertanyaan yang memancing debat sehat fans.', en: 'Close bilingual captions with a focused debate prompt.' },
      { id: 'Ukur efisiensi per platform — lebih selektif di TikTok bisa mendongkrak ER.', en: 'Track efficiency per channel — tighter curation on TikTok can lift ER.' },
    ],
  },
  {
    id: 'note-political-meme',
    slug: 'breaking-news-political-meme-8m-views',
    category: { id: 'Viral Growth', en: 'Viral Growth' },
    date: 'Jun 2025',
    readTime: '5 min read',
    metricBadge: '8.08M Views · 87.6% Non-Foll',
    cover: '/assets/work/pedjuang-insights-8m.webp',
    title: {
      id: 'Anatomi Format "Breaking News Political Meme": 8 Juta Views & 87.6% Non-Followers',
      en: 'Anatomy of a "Breaking News Political Meme": 8M Views & 87.6% Non-Follower Reach',
    },
    excerpt: {
      id: 'Case notes mengubah akun @podcast_pedjuang yang sepi interaksi jadi ruang diskusi publik aktif (+9,000 followers dalam 1 kuartal) lewat format hook 3 detik.',
      en: 'Case notes on turning low-engagement @podcast_pedjuang into an active public discussion hub (+9,000 followers in 90 days) by re-engineering the first 3 seconds.',
    },
    sections: [
      {
        heading: { id: '1. Pola Visual Berita yang Langsung Dikenali Otak', en: '1. Instant Visual Pattern Recognition' },
        body: {
          id: 'User Instagram nge-scan feed dalam kurang dari satu detik. Dengan pinjam visual layout "Breaking News" (running ticker, judul kontras tinggi) lalu dibelokkan ke humor satire yang relatable, orang otomatis berhenti scroll.',
          en: 'Instagram users scan feeds in under a second. Borrowing unmistakable "Breaking News" framing (lower-third tickers, stark headline contrast) and pivoting into razor-sharp relatable satire creates an involuntary scroll-stop.',
        },
      },
      {
        heading: { id: '2. Relatability + Skepticism = Mesin Share Organik', en: '2. Relatability + Skepticism = Organic Share Engine' },
        body: {
          id: 'Dari total 8,085,525 views dalam 90 hari, 87.6% datang dari non-followers. Itu terjadi karena audiens langsung merasa "ini relate banget" dan nge-share ke DM atau Story. Review mingguan Instagram Insights ngebantu nyaring topik yang retention-nya paling tinggi.',
          en: 'Out of 8,085,525 views in 90 days, 87.6% came from non-followers. That happens when viewers immediately feel seen and share to Stories or DMs. Weekly Instagram Insights audits sharpened our topic selection and pacing every sprint.',
        },
      },
    ],
    takeaways: [
      { id: 'Visual yang familiar + twist tak terduga mengalahkan produksi mahal tanpa hook.', en: 'Visual familiarity plus an unexpected twist beats expensive production without a hook.' },
      { id: 'Pantau rasio Non-Follower Reach sebagai kompas utama viralitas organik.', en: 'Track Non-Follower Reach ratio as the North Star for true organic shareability.' },
      { id: 'Editing cepat di CapCut bikin tim bisa rilis sebelum momentum isu lewat.', en: 'Agile CapCut editing lets you ship while the news cycle is still peaking.' },
    ],
  },
  {
    id: 'note-ai-photoshop',
    slug: 'hybrid-ai-photoshop-brand-workflow',
    category: { id: 'Creative Workflow', en: 'Creative Workflow' },
    date: 'Apr 2026',
    readTime: '3 min read',
    metricBadge: '75/117 Visuals (64%)',
    cover: '/assets/work/sg8-ai-hq.webp',
    title: {
      id: 'Gabungin AI-Generated Visual & Adobe Photoshop Tanpa Kehilangan Identitas Brand',
      en: 'Blending AI-Generated Visuals with Adobe Photoshop Without Losing Brand Identity',
    },
    excerpt: {
      id: 'Cara saya memproduksi 64% total aset visual SG8 Group secara part-time — pakai AI untuk kecepatan ideasi dan Photoshop buat presisi brand.',
      en: 'How I delivered 64% of SG8 Group’s published visual output part-time—leveraging AI for rapid base generation and Photoshop for brand precision.',
    },
    sections: [
      {
        heading: { id: '1. AI Sebagai Base Canvas, Bukan File Final', en: '1. AI as the Base Canvas, Never the Final File' },
        body: {
          id: 'Kesalahan yang sering kejadian saat pakai AI adalah langsung upload output mentah. Akibatnya warna corporate melenceng, detail seragam aneh, dan teks berantakan. Di SG8 Group, AI dipakai untuk ngebut di tahap komposisi dan lighting dasar.',
          en: 'The biggest mistake creative teams make with AI is publishing raw outputs. Uniform details break, colors drift, and typography looks uncanny. At SG8 Group, AI handled rapid composition and base lighting.',
        },
      },
      {
        heading: { id: '2. Finishing Presisi di Adobe Photoshop', en: '2. Precision Finishing in Adobe Photoshop' },
        body: {
          id: 'Penentu kualitas tetap di Adobe Photoshop: color grading biru corporate SG8, retouching detail karakter, pasang emblem logo vektor asli, sampai layout tipografi rapi. Produksi jadi 2–3× lebih cepat tapi tetap 100% on-brand.',
          en: 'Real quality happens inside Photoshop: exact SG8 corporate blue grading, character retouching, crisp vector logo placement, and clean typographic hierarchy—delivering massive speed without sacrificing brand standards.',
        },
      },
    ],
    takeaways: [
      { id: 'Kunci style prompt dari awal biar seluruh seri ilustrasi terasa satu universe.', en: 'Lock art-direction prompt tokens early so every slide feels like one cohesive universe.' },
      { id: 'Selalu ganti teks dan logo AI pakai aset vektor asli di Photoshop/Illustrator.', en: 'Always replace AI text and logos with true vector brand assets.' },
    ],
  },
  {
    id: 'note-dual-edge',
    slug: 'strategist-who-can-execute-visuals',
    category: { id: 'Career & Craft', en: 'Career & Craft' },
    date: 'Jan 2026',
    readTime: '3 min read',
    metricBadge: 'End-to-End Hybrid',
    cover: '/assets/work/sera-trac-makassar-1.webp',
    title: {
      id: 'Kenapa Content Strategist yang Bisa Desain & Edit Sendiri Bergerak 2× Lebih Cepat',
      en: 'Why a Content Strategist Who Designs & Edits Independently Ships 2× Faster',
    },
    excerpt: {
      id: 'Pelajaran dari pindah lintas industri: live esports (Mineski), viral video (Sigma Works), OTT media (Emtek Digital), dan corporate Astra (SERA).',
      en: 'Lessons learned jumping across live esports (Mineski), viral video (Sigma Works), OTT ad-tech (Emtek Digital), and Astra corporate marketing (SERA).',
    },
    sections: [
      {
        heading: { id: '1. Memangkas Jarak Antara Ide dan Eksekusi', en: '1. Closing the Gap Between Strategy and Shipping' },
        body: {
          id: 'Pas lagi live tournament kayak MSC 2024 atau MPL ID S17 & S18, jendela momentum viral cuma 15–30 menit. Paham Adobe Photoshop, Premiere Pro, After Effects, dan CapCut bikin saya bisa bikin creative brief yang realistis buat desainer — sekaligus langsung turun tangan eksekusi visual kalau timeline lagi mepet.',
          en: 'During live tournaments like MSC 2024 or MPL ID S17 & S18, viral windows last 15–30 minutes. Knowing Photoshop, Premiere Pro, After Effects, and CapCut lets me write sharper briefs for designers—and step in to execute urgent visuals independently when timelines tighten.',
        },
      },
    ],
    takeaways: [
      { id: 'Strategi yang kuat paham batasan dan potensi teknis medium visualnya.', en: 'Great strategy understands the real constraints and magic of visual execution.' },
      { id: 'Gabungan data literacy + visual craft bikin kolaborasi lintas tim jauh lebih mulus.', en: 'Combining data literacy with visual craft makes cross-functional teamwork frictionless.' },
    ],
  },
];

export const UI_COPY = {
  id: {
    nav: {
      home: 'Home',
      work: 'Work',
      about: 'About',
      cv: 'CV',
      project: 'Project',
      notes: 'Notes',
      hireMe: 'Hire Me',
    },
    hero: {
      badge: 'Open for Full-Time & Freelance · Jakarta',
      line1Prefix: 'I craft',
      line1Italic: 'content',
      line2: 'audiences remember.',
      sub: 'Social Media & Content Strategist — mengolah data, kultur digital, dan eksekusi visual mandiri jadi 4.7B+ cross-platform reach & 6.41B+ views.',
      ctaPrimary: 'Lihat Case Studies',
      ctaSecondary: 'Download CV (PDF)',
      scroll: 'SCROLL TO EXPLORE',
      modeArc: '3D Orbit',
      modeDiag: 'Diagonal',
    },
    stack: {
      eyebrow: '01 / 2024 — 2026',
      shipped: 'Assets shipped: 12,500+ posts',
      titlePrefix: 'Setiap campaign berawal dari tumpukan ide.',
      titleItalic: 'Saya pilih satu yang perform.',
      hint: 'Pilih kategori di kanan atau klik kartu untuk buka detail case study.',
      openCase: 'Buka Case Study',
      viewStack: '3D Stack',
      viewGrid: 'Grid',
    },
    fan: {
      titleTop: 'Built for the brief.',
      titleBottom: 'Tuned for the reach.',
      desc: 'Dari content strategy dan bilingual copywriting sampai visual design & video editing — setiap konten dirancang biar berhenti di timeline audiens yang tepat.',
      placeholder: 'Cari project, klien, atau skill (mis. MPL S18, Political Meme, Soundrenaline, TRAC)...',
      noResults: 'Belum ketemu — coba kata kunci "MPL S18", "SG8", "Vidio", atau "TRAC".',
    },
    about: {
      badge: 'ABOUT ME · IMPACT & COMPARISON',
      headlineStart: 'Impact itu',
      headlineHighlight1: 'terukur.',
      headlineMid: 'Banyak konten cuma ke-skip di timeline. Konten saya bikin orang',
      headlineHighlight2: 'berhenti scroll',
      headlineEnd: '— nyatuin strategy, storytelling, dan eksekusi visual ke satu arah: audiens kamu.',
      kpis: [
        { value: '4.70B+', label: 'Combined Reach MPL ID S17 (3.01B) & S18 (1.69B) lintas 4 platform' },
        { value: '6.41B+', label: 'Combined Views & Impressions (4.00B S17 + 2.41B S18 · 12,530 Posts)' },
        { value: '223.5M+', label: 'Total Engagement MPL ID S17 & S18 (Avg ER ~4.75% · FB 10.4%+)' },
        { value: '8.08M & 64%', label: 'Viral Views @podcast_pedjuang (87.6% Non-Foll) & 75/117 SG8 Visuals' },
      ],
      compareTitle: 'MPL ID S17 vs S18 — Cross-Platform Insights',
      compareSub: 'Perbandingan data riil Instagram, TikTok, Facebook, dan YouTube selama dua musim penuh bersama MLBB Esports ID.',
    },
    workGrid: {
      title: 'Selected work, 2024—2026',
      subtitle: 'Selected campaign & project lintas Esports Nasional & Global, Viral Reels, Corporate Brand, sampai Digital Ads OTT.',
      seeAll: 'Semua 13 Project',
      inspect: 'Detail',
    },
    projectShowcase: {
      eyebrow: 'PROJECT · MOBILE & CREATIVE LAB',
      titlePrefix: 'Every story,',
      titleItalic: 'in your pocket.',
      subtitle: 'Preview project format mobile-first — pilih akun di bawah buat coba simulasi feed interaktif & bedah proses kreatif di baliknya.',
      labTitle: 'Project Exploration Lab',
      labSub: 'Bedah alur kerja AI × Photoshop, anatomi hook viral 87.6% non-followers, preview iklan Vidio L-Frame, dan identitas teknis armada.',
    },
    cv: {
      eyebrow: 'CURRICULUM VITAE',
      title: 'Experience & Track Record',
      subtitle: 'Rekam jejak resmi Emillio Bintang Setyanto S — dari social media strategy skala nasional hingga eksekusi visual design & video production.',
      download: 'Download CV (PDF)',
      tabs: {
        all: 'Semua',
        social: 'Content & Social Media',
        design: 'Design & Production',
        organization: 'Org & Education',
      },
      skillsTitle: 'Skills & Tools',
      eduTitle: 'Education & Certification',
    },
    notes: {
      eyebrow: 'BLOG & FIELD NOTES',
      title: 'Strategy Notes & Playbook',
      subtitle: 'Catatan pola pikir, eksperimen format, dan pelajaran nyata dari ngerjain campaign jutaan sampai miliaran views.',
      readMore: 'Baca Note',
    },
    contact: {
      eyebrow: 'CONTACT / HIRE ME',
      titlePrefix: "Let's build",
      titleItalic: 'yours.',
      subtitle: 'Lagi cari Social Media Strategist, Video Editor, Graphic Designer, atau Copywriter? Pilih kategori role & kirim brief singkat di bawah ya.',
      intents: [
        'Social Media Full-Time Role',
        'Video Editor Freelance',
        'Graphic Design Full-Time Role',
        'Copywriting Freelance',
      ],
      namePlaceholder: 'Nama kamu / Perusahaan',
      emailPlaceholder: 'Email kamu',
      briefPlaceholder: 'Ceritakan brief project, role, atau target brand kamu...',
      sendBtn: 'Kirim Brief',
      sentTitle: 'Brief siap dikirim!',
      sentDesc: 'Makasih udah reach out! Biar makin cepat, kamu bisa langsung lanjut lewat WhatsApp atau Email dengan satu klik di bawah.',
      openWa: 'Lanjut via WhatsApp',
      openMail: 'Kirim via Email',
      reset: 'Tulis Pesan Lain',
      copied: 'Email tersalin!',
      copyEmail: 'Copy Email',
    },
  },
  en: {
    nav: {
      home: 'Home',
      work: 'Work',
      about: 'About',
      cv: 'CV',
      project: 'Project',
      notes: 'Notes',
      hireMe: 'Hire Me',
    },
    hero: {
      badge: 'Open for Full-Time & Freelance · Jakarta',
      line1Prefix: 'I craft',
      line1Italic: 'content',
      line2: 'audiences remember.',
      sub: 'Social Media & Content Strategist — turning analytics, digital culture, and hands-on visual craft into 4.7B+ cross-platform reach & 6.41B+ views.',
      ctaPrimary: 'Explore Case Studies',
      ctaSecondary: 'Download CV (PDF)',
      scroll: 'SCROLL TO EXPLORE',
      modeArc: '3D Orbit',
      modeDiag: 'Diagonal',
    },
    stack: {
      eyebrow: '01 / 2024 — 2026',
      shipped: 'Assets shipped: 12,500+ posts',
      titlePrefix: 'Every campaign starts as a pile of ideas.',
      titleItalic: 'I pull out the one that performs.',
      hint: 'Pick a category on the right or click any card to inspect the full case study.',
      openCase: 'Open Case Study',
      viewStack: '3D Stack',
      viewGrid: 'Grid',
    },
    fan: {
      titleTop: 'Built for the brief.',
      titleBottom: 'Tuned for the reach.',
      desc: 'From content strategy and bilingual copywriting to visual design and video editing — every piece is crafted to stop the scroll where your audience actually lives.',
      placeholder: 'Search projects, clients, or skills (e.g. MPL S18, Political Meme, Soundrenaline, TRAC)...',
      noResults: 'No direct match — try "MPL S18", "SG8", "Vidio", or "TRAC".',
    },
    about: {
      badge: 'ABOUT ME · IMPACT & COMPARISON',
      headlineStart: 'Impact is',
      headlineHighlight1: 'measurable.',
      headlineMid: 'Most content gets scrolled past. Mine',
      headlineHighlight2: 'stops the feed',
      headlineEnd: '— strategy, storytelling, and visual execution moving in one direction: toward your audience.',
      kpis: [
        { value: '4.70B+', label: 'Combined Reach MPL ID S17 (3.01B) & S18 (1.69B) across 4 platforms' },
        { value: '6.41B+', label: 'Combined Views & Impressions (4.00B S17 + 2.41B S18 · 12,530 Posts)' },
        { value: '223.5M+', label: 'Total Engagement MPL ID S17 & S18 (Avg ER ~4.75% · FB 10.4%+)' },
        { value: '8.08M & 64%', label: 'Organic Views @podcast_pedjuang (87.6% Non-Foll) & 75/117 SG8 Visuals' },
      ],
      compareTitle: 'MPL ID S17 vs S18 — Cross-Platform Insights',
      compareSub: 'Verified performance comparison across Instagram, TikTok, Facebook, and YouTube over two full MLBB Esports ID seasons.',
    },
    workGrid: {
      title: 'Selected work, 2024—2026',
      subtitle: 'Selected campaigns & projects spanning National & Global Esports, Viral Reels, Corporate Brands, and OTT Digital Ads.',
      seeAll: 'All 13 Projects',
      inspect: 'Inspect',
    },
    projectShowcase: {
      eyebrow: 'PROJECT · MOBILE & CREATIVE LAB',
      titlePrefix: 'Every story,',
      titleItalic: 'in your pocket.',
      subtitle: 'Mobile-first project preview — switch accounts inside the live phone mockup and explore hands-on breakdowns below.',
      labTitle: 'Project Exploration Lab',
      labSub: 'Hands-on breakdowns across AI × Photoshop workflows, 87.6% non-follower hook anatomy, Vidio OTT L-Frame preview, and fleet branding specs.',
    },
    cv: {
      eyebrow: 'CURRICULUM VITAE',
      title: 'Experience & Track Record',
      subtitle: 'Verified career history of Emillio Bintang Setyanto S — spanning national esports strategy, viral video growth, and cross-industry visual production.',
      download: 'Download CV (PDF)',
      tabs: {
        all: 'All',
        social: 'Content & Social Media',
        design: 'Design & Production',
        organization: 'Org & Education',
      },
      skillsTitle: 'Skills & Tools',
      eduTitle: 'Education & Certification',
    },
    notes: {
      eyebrow: 'BLOG & FIELD NOTES',
      title: 'Strategy Notes & Playbook',
      subtitle: 'Practical frameworks, format experiments, and battle-tested lessons from shipping million-to-billion view campaigns.',
      readMore: 'Read Note',
    },
    contact: {
      eyebrow: 'CONTACT / HIRE ME',
      titlePrefix: "Let's build",
      titleItalic: 'yours.',
      subtitle: 'Hiring for Social Media, Video Editing, Graphic Design, or Copywriting? Pick a role below and drop a quick brief.',
      intents: [
        'Social Media Full-Time Role',
        'Video Editor Freelance',
        'Graphic Design Full-Time Role',
        'Copywriting Freelance',
      ],
      namePlaceholder: 'Your Name / Company',
      emailPlaceholder: 'Your Email',
      briefPlaceholder: 'Tell me about your role, project brief, or brand goal...',
      sendBtn: 'Send Brief',
      sentTitle: 'Brief ready to send!',
      sentDesc: 'Thanks for reaching out! Connect instantly via WhatsApp or launch your email client pre-filled below.',
      openWa: 'Continue on WhatsApp',
      openMail: 'Send via Email',
      reset: 'Send Another Note',
      copied: 'Email copied!',
      copyEmail: 'Copy Email',
    },
  },
} as const;
