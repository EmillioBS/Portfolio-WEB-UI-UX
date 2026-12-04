export type ArchiveBrand =
  | 'all'
  | 'mpl-s18'
  | 'mpl-s17'
  | 'ewc-2026'
  | 'msc-2024'
  | 'pedjuang'
  | 'sg8'
  | 'emtek'
  | 'sera';

export interface ArchiveVisual {
  id: string;
  src: string;
  brand: Exclude<ArchiveBrand, 'all'>;
  brandLabel: string;
  projectId: string;
  year: string;
  title: string;
  aspect: 'portrait' | 'landscape' | 'square';
}

export const ARCHIVE_BRANDS: { id: ArchiveBrand; label: string }[] = [
  { id: 'all', label: 'All Visuals' },
  { id: 'mpl-s18', label: 'MPL ID S18' },
  { id: 'mpl-s17', label: 'MPL ID S17' },
  { id: 'ewc-2026', label: 'EWC 2026' },
  { id: 'msc-2024', label: 'MSC 2024' },
  { id: 'pedjuang', label: '@podcast_pedjuang' },
  { id: 'sg8', label: 'SG8 Group' },
  { id: 'emtek', label: 'Emtek Digital' },
  { id: 'sera', label: 'SERA · TRAC & SELOG' },
];

export const VISUAL_ARCHIVE: ArchiveVisual[] = [
  {
    "id": "mpl-s18-1",
    "src": "/assets/work/mpl-s18-wrapped-1.webp",
    "brand": "mpl-s18",
    "brandLabel": "MPL ID S18 Surabaya",
    "projectId": "mpl-s18-wrapped",
    "year": "2026",
    "title": "MPL ID S18 Wrapped — Kembali ke Surabaya (Cover)",
    "aspect": "portrait"
  },
  {
    "id": "mpl-s18-2",
    "src": "/assets/work/mpl-s18-wrapped-2.webp",
    "brand": "mpl-s18",
    "brandLabel": "MPL ID S18 Surabaya",
    "projectId": "mpl-s18-wrapped",
    "year": "2026",
    "title": "MPL ID S18 — Pahlawan Lama (S2) vs Pahlawan Baru (S18)",
    "aspect": "portrait"
  },
  {
    "id": "mpl-s18-3",
    "src": "/assets/work/mpl-s18-wrapped-3.webp",
    "brand": "mpl-s18",
    "brandLabel": "MPL ID S18 Surabaya",
    "projectId": "mpl-s18-wrapped",
    "year": "2026",
    "title": "MPL ID S18 — 60,872+ Playoffs Surabaya & 73,920+ Total Pengunjung",
    "aspect": "portrait"
  },
  {
    "id": "mpl-s18-4",
    "src": "/assets/work/mpl-s18-wrapped-4.webp",
    "brand": "mpl-s18",
    "brandLabel": "MPL ID S18 Surabaya",
    "projectId": "mpl-s18-wrapped",
    "year": "2026",
    "title": "MPL ID S18 — 2.41 Miliar+ Views & 75.8 Juta+ Jam Ditonton",
    "aspect": "portrait"
  },
  {
    "id": "mpl-s18-5",
    "src": "/assets/work/mpl-s18-wrapped-5.webp",
    "brand": "mpl-s18",
    "brandLabel": "MPL ID S18 Surabaya",
    "projectId": "mpl-s18-wrapped",
    "year": "2026",
    "title": "MPL ID S18 — Matur Nuwun, Surabaya! (Closer)",
    "aspect": "portrait"
  },
  {
    "id": "arc-p5-1",
    "src": "/assets/archive/p05_01.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #1",
    "aspect": "portrait"
  },
  {
    "id": "arc-p5-2",
    "src": "/assets/archive/p05_02.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #2",
    "aspect": "portrait"
  },
  {
    "id": "arc-p5-3",
    "src": "/assets/archive/p05_03.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #3",
    "aspect": "portrait"
  },
  {
    "id": "arc-p5-4",
    "src": "/assets/archive/p05_04.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #4",
    "aspect": "portrait"
  },
  {
    "id": "arc-p5-5",
    "src": "/assets/archive/p05_05.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #5",
    "aspect": "portrait"
  },
  {
    "id": "arc-p5-6",
    "src": "/assets/archive/p05_06.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #6",
    "aspect": "portrait"
  },
  {
    "id": "arc-p5-7",
    "src": "/assets/archive/p05_07.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #7",
    "aspect": "portrait"
  },
  {
    "id": "arc-p5-8",
    "src": "/assets/archive/p05_08.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #8",
    "aspect": "portrait"
  },
  {
    "id": "arc-p5-9",
    "src": "/assets/archive/p05_09.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #9",
    "aspect": "portrait"
  },
  {
    "id": "arc-p5-10",
    "src": "/assets/archive/p05_10.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #10",
    "aspect": "portrait"
  },
  {
    "id": "arc-p6-1",
    "src": "/assets/archive/p06_01.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #11",
    "aspect": "portrait"
  },
  {
    "id": "arc-p6-2",
    "src": "/assets/archive/p06_02.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #12",
    "aspect": "portrait"
  },
  {
    "id": "arc-p6-3",
    "src": "/assets/archive/p06_03.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #13",
    "aspect": "portrait"
  },
  {
    "id": "arc-p6-4",
    "src": "/assets/archive/p06_04.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #14",
    "aspect": "portrait"
  },
  {
    "id": "arc-p6-5",
    "src": "/assets/archive/p06_05.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #15",
    "aspect": "portrait"
  },
  {
    "id": "arc-p6-6",
    "src": "/assets/archive/p06_06.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #16",
    "aspect": "portrait"
  },
  {
    "id": "arc-p6-7",
    "src": "/assets/archive/p06_07.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #17",
    "aspect": "portrait"
  },
  {
    "id": "arc-p6-8",
    "src": "/assets/archive/p06_08.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #18",
    "aspect": "portrait"
  },
  {
    "id": "arc-p6-9",
    "src": "/assets/archive/p06_09.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #19",
    "aspect": "portrait"
  },
  {
    "id": "arc-p6-10",
    "src": "/assets/archive/p06_10.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #20",
    "aspect": "portrait"
  },
  {
    "id": "arc-p7-1",
    "src": "/assets/archive/p07_01.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #21",
    "aspect": "portrait"
  },
  {
    "id": "arc-p7-2",
    "src": "/assets/archive/p07_02.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #22",
    "aspect": "portrait"
  },
  {
    "id": "arc-p7-3",
    "src": "/assets/archive/p07_03.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #23",
    "aspect": "portrait"
  },
  {
    "id": "arc-p7-4",
    "src": "/assets/archive/p07_04.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #24",
    "aspect": "portrait"
  },
  {
    "id": "arc-p7-5",
    "src": "/assets/archive/p07_05.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #25",
    "aspect": "portrait"
  },
  {
    "id": "arc-p7-6",
    "src": "/assets/archive/p07_06.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #26",
    "aspect": "portrait"
  },
  {
    "id": "arc-p7-7",
    "src": "/assets/archive/p07_07.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #27",
    "aspect": "portrait"
  },
  {
    "id": "arc-p7-8",
    "src": "/assets/archive/p07_08.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #28",
    "aspect": "portrait"
  },
  {
    "id": "arc-p7-9",
    "src": "/assets/archive/p07_09.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #29",
    "aspect": "portrait"
  },
  {
    "id": "arc-p7-10",
    "src": "/assets/archive/p07_10.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Narrative #30",
    "aspect": "portrait"
  },
  {
    "id": "arc-p8-1",
    "src": "/assets/archive/p08_01.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Playoffs Story #1",
    "aspect": "portrait"
  },
  {
    "id": "arc-p8-2",
    "src": "/assets/archive/p08_02.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17 Wrapped",
    "projectId": "mpl-s17-wrapped",
    "year": "2026",
    "title": "MPL ID S17 Wrapped Slide #1",
    "aspect": "portrait"
  },
  {
    "id": "arc-p8-3",
    "src": "/assets/archive/p08_03.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Playoffs Story #2",
    "aspect": "portrait"
  },
  {
    "id": "arc-p8-4",
    "src": "/assets/archive/p08_04.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17 Wrapped",
    "projectId": "mpl-s17-wrapped",
    "year": "2026",
    "title": "MPL ID S17 Wrapped Slide #2",
    "aspect": "portrait"
  },
  {
    "id": "arc-p8-5",
    "src": "/assets/archive/p08_05.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Playoffs Story #3",
    "aspect": "portrait"
  },
  {
    "id": "arc-p8-6",
    "src": "/assets/archive/p08_06.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17 Wrapped",
    "projectId": "mpl-s17-wrapped",
    "year": "2026",
    "title": "MPL ID S17 Wrapped Slide #3",
    "aspect": "portrait"
  },
  {
    "id": "arc-p8-7",
    "src": "/assets/archive/p08_07.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Playoffs Story #4",
    "aspect": "portrait"
  },
  {
    "id": "arc-p8-8",
    "src": "/assets/archive/p08_08.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17 Wrapped",
    "projectId": "mpl-s17-wrapped",
    "year": "2026",
    "title": "MPL ID S17 Wrapped Slide #4",
    "aspect": "portrait"
  },
  {
    "id": "arc-p8-9",
    "src": "/assets/archive/p08_09.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17",
    "projectId": "mpl-indonesia-s17",
    "year": "2026",
    "title": "MPL ID S17 Playoffs Story #5",
    "aspect": "portrait"
  },
  {
    "id": "arc-p8-10",
    "src": "/assets/archive/p08_10.webp",
    "brand": "mpl-s17",
    "brandLabel": "MPL ID S17 Wrapped",
    "projectId": "mpl-s17-wrapped",
    "year": "2026",
    "title": "MPL ID S17 Wrapped Slide #5",
    "aspect": "portrait"
  },
  {
    "id": "arc-p9-1",
    "src": "/assets/archive/p09_01.webp",
    "brand": "ewc-2026",
    "brandLabel": "MWI & MSC EWC 2026",
    "projectId": "ewc-2026-mlbb",
    "year": "2026",
    "title": "EWC 2026 Global Story #1",
    "aspect": "portrait"
  },
  {
    "id": "arc-p9-2",
    "src": "/assets/archive/p09_02.webp",
    "brand": "ewc-2026",
    "brandLabel": "MWI & MSC EWC 2026",
    "projectId": "ewc-2026-mlbb",
    "year": "2026",
    "title": "EWC 2026 Global Story #2",
    "aspect": "portrait"
  },
  {
    "id": "arc-p9-3",
    "src": "/assets/archive/p09_03.webp",
    "brand": "ewc-2026",
    "brandLabel": "MWI & MSC EWC 2026",
    "projectId": "ewc-2026-mlbb",
    "year": "2026",
    "title": "EWC 2026 Global Story #3",
    "aspect": "portrait"
  },
  {
    "id": "arc-p9-4",
    "src": "/assets/archive/p09_04.webp",
    "brand": "ewc-2026",
    "brandLabel": "MWI & MSC EWC 2026",
    "projectId": "ewc-2026-mlbb",
    "year": "2026",
    "title": "EWC 2026 Global Story #4",
    "aspect": "portrait"
  },
  {
    "id": "arc-p9-5",
    "src": "/assets/archive/p09_05.webp",
    "brand": "ewc-2026",
    "brandLabel": "MWI & MSC EWC 2026",
    "projectId": "ewc-2026-mlbb",
    "year": "2026",
    "title": "EWC 2026 Global Story #5",
    "aspect": "portrait"
  },
  {
    "id": "arc-p9-6",
    "src": "/assets/archive/p09_06.webp",
    "brand": "ewc-2026",
    "brandLabel": "MWI & MSC EWC 2026",
    "projectId": "ewc-2026-mlbb",
    "year": "2026",
    "title": "EWC 2026 Global Story #6",
    "aspect": "portrait"
  },
  {
    "id": "arc-p9-7",
    "src": "/assets/archive/p09_07.webp",
    "brand": "ewc-2026",
    "brandLabel": "MWI & MSC EWC 2026",
    "projectId": "ewc-2026-mlbb",
    "year": "2026",
    "title": "EWC 2026 Global Story #7",
    "aspect": "portrait"
  },
  {
    "id": "arc-p9-8",
    "src": "/assets/archive/p09_08.webp",
    "brand": "ewc-2026",
    "brandLabel": "MWI & MSC EWC 2026",
    "projectId": "ewc-2026-mlbb",
    "year": "2026",
    "title": "EWC 2026 Global Story #8",
    "aspect": "portrait"
  },
  {
    "id": "arc-p9-9",
    "src": "/assets/archive/p09_09.webp",
    "brand": "ewc-2026",
    "brandLabel": "MWI & MSC EWC 2026",
    "projectId": "ewc-2026-mlbb",
    "year": "2026",
    "title": "EWC 2026 Global Story #9",
    "aspect": "portrait"
  },
  {
    "id": "arc-p9-10",
    "src": "/assets/archive/p09_10.webp",
    "brand": "ewc-2026",
    "brandLabel": "MWI & MSC EWC 2026",
    "projectId": "ewc-2026-mlbb",
    "year": "2026",
    "title": "EWC 2026 Global Story #10",
    "aspect": "portrait"
  },
  {
    "id": "arc-p10-1",
    "src": "/assets/archive/p10_01.webp",
    "brand": "ewc-2026",
    "brandLabel": "MWI & MSC EWC 2026",
    "projectId": "ewc-2026-mlbb",
    "year": "2026",
    "title": "EWC 2026 Global Story #11",
    "aspect": "portrait"
  },
  {
    "id": "arc-p10-2",
    "src": "/assets/archive/p10_02.webp",
    "brand": "ewc-2026",
    "brandLabel": "MWI & MSC EWC 2026",
    "projectId": "ewc-2026-mlbb",
    "year": "2026",
    "title": "EWC 2026 Global Story #12",
    "aspect": "portrait"
  },
  {
    "id": "arc-p10-3",
    "src": "/assets/archive/p10_03.webp",
    "brand": "ewc-2026",
    "brandLabel": "MWI & MSC EWC 2026",
    "projectId": "ewc-2026-mlbb",
    "year": "2026",
    "title": "EWC 2026 Global Story #13",
    "aspect": "portrait"
  },
  {
    "id": "arc-p10-4",
    "src": "/assets/archive/p10_04.webp",
    "brand": "ewc-2026",
    "brandLabel": "MWI & MSC EWC 2026",
    "projectId": "ewc-2026-mlbb",
    "year": "2026",
    "title": "EWC 2026 Global Story #14",
    "aspect": "portrait"
  },
  {
    "id": "arc-p15-1",
    "src": "/assets/archive/p15_01.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Matchday Schedule #1",
    "aspect": "landscape"
  },
  {
    "id": "arc-p15-2",
    "src": "/assets/archive/p15_02.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Matchday Schedule #2",
    "aspect": "landscape"
  },
  {
    "id": "arc-p16-1",
    "src": "/assets/archive/p16_01.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Player Storyline #1",
    "aspect": "portrait"
  },
  {
    "id": "arc-p16-2",
    "src": "/assets/archive/p16_02.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Player Storyline #2",
    "aspect": "portrait"
  },
  {
    "id": "arc-p16-3",
    "src": "/assets/archive/p16_03.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Player Storyline #3",
    "aspect": "portrait"
  },
  {
    "id": "arc-p16-4",
    "src": "/assets/archive/p16_04.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Player Storyline #4",
    "aspect": "portrait"
  },
  {
    "id": "arc-p16-5",
    "src": "/assets/archive/p16_05.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Player Storyline #5",
    "aspect": "portrait"
  },
  {
    "id": "arc-p16-6",
    "src": "/assets/archive/p16_06.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Player Storyline #6",
    "aspect": "portrait"
  },
  {
    "id": "arc-p17-1",
    "src": "/assets/archive/p17_01.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Regional Trophies #1",
    "aspect": "portrait"
  },
  {
    "id": "arc-p17-2",
    "src": "/assets/archive/p17_02.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Regional Trophies #2",
    "aspect": "portrait"
  },
  {
    "id": "arc-p17-3",
    "src": "/assets/archive/p17_03.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Regional Trophies #3",
    "aspect": "portrait"
  },
  {
    "id": "arc-p17-4",
    "src": "/assets/archive/p17_04.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Regional Trophies #4",
    "aspect": "portrait"
  },
  {
    "id": "arc-p17-5",
    "src": "/assets/archive/p17_05.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Regional Trophies #5",
    "aspect": "portrait"
  },
  {
    "id": "arc-p17-6",
    "src": "/assets/archive/p17_06.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Regional Trophies #6",
    "aspect": "portrait"
  },
  {
    "id": "arc-p18-1",
    "src": "/assets/archive/p18_01.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Activation & Gala #1",
    "aspect": "portrait"
  },
  {
    "id": "arc-p18-2",
    "src": "/assets/archive/p18_02.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Activation & Gala #2",
    "aspect": "portrait"
  },
  {
    "id": "arc-p18-3",
    "src": "/assets/archive/p18_03.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Activation & Gala #3",
    "aspect": "portrait"
  },
  {
    "id": "arc-p18-4",
    "src": "/assets/archive/p18_04.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Activation & Gala #4",
    "aspect": "portrait"
  },
  {
    "id": "arc-p18-5",
    "src": "/assets/archive/p18_05.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Activation & Gala #5",
    "aspect": "portrait"
  },
  {
    "id": "arc-p18-6",
    "src": "/assets/archive/p18_06.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Activation & Gala #6",
    "aspect": "portrait"
  },
  {
    "id": "arc-p19-1",
    "src": "/assets/archive/p19_01.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Top Plays Reel #1",
    "aspect": "portrait"
  },
  {
    "id": "arc-p19-2",
    "src": "/assets/archive/p19_02.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Top Plays Reel #2",
    "aspect": "portrait"
  },
  {
    "id": "arc-p19-3",
    "src": "/assets/archive/p19_03.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Top Plays Reel #3",
    "aspect": "portrait"
  },
  {
    "id": "arc-p19-4",
    "src": "/assets/archive/p19_04.webp",
    "brand": "msc-2024",
    "brandLabel": "MLBB MSC 2024",
    "projectId": "msc-2024-global",
    "year": "2024",
    "title": "MSC 2024 Top Plays Reel #4",
    "aspect": "portrait"
  },
  {
    "id": "arc-p21-1",
    "src": "/assets/archive/p21_01.webp",
    "brand": "pedjuang",
    "brandLabel": "@podcast_pedjuang",
    "projectId": "podcast-pedjuang",
    "year": "2025",
    "title": "Breaking News Political Meme — Viral Hook",
    "aspect": "portrait"
  },
  {
    "id": "arc-p21-2",
    "src": "/assets/archive/p21_02.webp",
    "brand": "pedjuang",
    "brandLabel": "@podcast_pedjuang",
    "projectId": "podcast-pedjuang",
    "year": "2025",
    "title": "Verified IG Insights — 8,085,525 Views & 87.6% Non-Followers",
    "aspect": "portrait"
  },
  {
    "id": "arc-p22-1",
    "src": "/assets/archive/p22_01.webp",
    "brand": "pedjuang",
    "brandLabel": "@podcast_pedjuang",
    "projectId": "podcast-pedjuang",
    "year": "2025",
    "title": "@podcast_pedjuang Satire Reel #1",
    "aspect": "portrait"
  },
  {
    "id": "arc-p22-2",
    "src": "/assets/archive/p22_02.webp",
    "brand": "pedjuang",
    "brandLabel": "@podcast_pedjuang",
    "projectId": "podcast-pedjuang",
    "year": "2025",
    "title": "@podcast_pedjuang Satire Reel #2",
    "aspect": "portrait"
  },
  {
    "id": "arc-p22-3",
    "src": "/assets/archive/p22_03.webp",
    "brand": "pedjuang",
    "brandLabel": "@podcast_pedjuang",
    "projectId": "podcast-pedjuang",
    "year": "2025",
    "title": "@podcast_pedjuang Satire Reel #3",
    "aspect": "portrait"
  },
  {
    "id": "arc-p22-4",
    "src": "/assets/archive/p22_04.webp",
    "brand": "pedjuang",
    "brandLabel": "@podcast_pedjuang",
    "projectId": "podcast-pedjuang",
    "year": "2025",
    "title": "@podcast_pedjuang Satire Reel #4",
    "aspect": "portrait"
  },
  {
    "id": "arc-p25-1",
    "src": "/assets/archive/p25_01.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #1",
    "aspect": "portrait"
  },
  {
    "id": "arc-p25-2",
    "src": "/assets/archive/p25_02.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #2",
    "aspect": "portrait"
  },
  {
    "id": "arc-p25-3",
    "src": "/assets/archive/p25_03.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #3",
    "aspect": "portrait"
  },
  {
    "id": "arc-p25-4",
    "src": "/assets/archive/p25_04.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #4",
    "aspect": "portrait"
  },
  {
    "id": "arc-p25-5",
    "src": "/assets/archive/p25_05.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #5",
    "aspect": "portrait"
  },
  {
    "id": "arc-p25-6",
    "src": "/assets/archive/p25_06.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #6",
    "aspect": "portrait"
  },
  {
    "id": "arc-p25-7",
    "src": "/assets/archive/p25_07.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #7",
    "aspect": "portrait"
  },
  {
    "id": "arc-p25-8",
    "src": "/assets/archive/p25_08.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #8",
    "aspect": "portrait"
  },
  {
    "id": "arc-p25-9",
    "src": "/assets/archive/p25_09.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #9",
    "aspect": "portrait"
  },
  {
    "id": "arc-p25-10",
    "src": "/assets/archive/p25_10.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #10",
    "aspect": "portrait"
  },
  {
    "id": "arc-p26-1",
    "src": "/assets/archive/p26_01.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #11",
    "aspect": "portrait"
  },
  {
    "id": "arc-p26-2",
    "src": "/assets/archive/p26_02.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #12",
    "aspect": "portrait"
  },
  {
    "id": "arc-p26-3",
    "src": "/assets/archive/p26_03.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #13",
    "aspect": "portrait"
  },
  {
    "id": "arc-p26-4",
    "src": "/assets/archive/p26_04.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #14",
    "aspect": "portrait"
  },
  {
    "id": "arc-p26-5",
    "src": "/assets/archive/p26_05.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #15",
    "aspect": "portrait"
  },
  {
    "id": "arc-p26-6",
    "src": "/assets/archive/p26_06.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #16",
    "aspect": "portrait"
  },
  {
    "id": "arc-p26-7",
    "src": "/assets/archive/p26_07.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #17",
    "aspect": "portrait"
  },
  {
    "id": "arc-p26-8",
    "src": "/assets/archive/p26_08.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Corporate IG Feed #18",
    "aspect": "portrait"
  },
  {
    "id": "arc-p27-1",
    "src": "/assets/archive/p27_01.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Workplace Reels Cover #1",
    "aspect": "portrait"
  },
  {
    "id": "arc-p27-2",
    "src": "/assets/archive/p27_02.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Workplace Reels Cover #2",
    "aspect": "portrait"
  },
  {
    "id": "arc-p27-3",
    "src": "/assets/archive/p27_03.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Workplace Reels Cover #3",
    "aspect": "portrait"
  },
  {
    "id": "arc-p27-4",
    "src": "/assets/archive/p27_04.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Workplace Reels Cover #4",
    "aspect": "portrait"
  },
  {
    "id": "arc-p28-1",
    "src": "/assets/archive/p28_01.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Workplace Reels Cover #5",
    "aspect": "portrait"
  },
  {
    "id": "arc-p28-2",
    "src": "/assets/archive/p28_02.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Workplace Reels Cover #6",
    "aspect": "portrait"
  },
  {
    "id": "arc-p28-3",
    "src": "/assets/archive/p28_03.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Workplace Reels Cover #7",
    "aspect": "portrait"
  },
  {
    "id": "arc-p28-4",
    "src": "/assets/archive/p28_04.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Workplace Reels Cover #8",
    "aspect": "portrait"
  },
  {
    "id": "arc-p29-1",
    "src": "/assets/archive/p29_01.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group (AI × PS)",
    "projectId": "sg8-ai-photoshop",
    "year": "2026",
    "title": "SG8 AI × Photoshop Storyboard #1",
    "aspect": "landscape"
  },
  {
    "id": "arc-p29-2",
    "src": "/assets/archive/p29_02.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group (AI × PS)",
    "projectId": "sg8-ai-photoshop",
    "year": "2026",
    "title": "SG8 AI × Photoshop Storyboard #2",
    "aspect": "landscape"
  },
  {
    "id": "arc-p29-3",
    "src": "/assets/archive/p29_03.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group (AI × PS)",
    "projectId": "sg8-ai-photoshop",
    "year": "2026",
    "title": "SG8 AI × Photoshop Storyboard #3",
    "aspect": "landscape"
  },
  {
    "id": "arc-p29-4",
    "src": "/assets/archive/p29_04.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group (AI × PS)",
    "projectId": "sg8-ai-photoshop",
    "year": "2026",
    "title": "SG8 AI × Photoshop Storyboard #4",
    "aspect": "landscape"
  },
  {
    "id": "arc-p29-5",
    "src": "/assets/archive/p29_05.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group (AI × PS)",
    "projectId": "sg8-ai-photoshop",
    "year": "2026",
    "title": "SG8 AI × Photoshop Storyboard #5",
    "aspect": "landscape"
  },
  {
    "id": "arc-p29-6",
    "src": "/assets/archive/p29_06.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group (AI × PS)",
    "projectId": "sg8-ai-photoshop",
    "year": "2026",
    "title": "SG8 AI × Photoshop Storyboard #6",
    "aspect": "landscape"
  },
  {
    "id": "arc-p30-1",
    "src": "/assets/archive/p30_01.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group (AI × PS)",
    "projectId": "sg8-ai-photoshop",
    "year": "2026",
    "title": "SG8 AI × Photoshop Storyboard #7",
    "aspect": "landscape"
  },
  {
    "id": "arc-p30-2",
    "src": "/assets/archive/p30_02.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group (AI × PS)",
    "projectId": "sg8-ai-photoshop",
    "year": "2026",
    "title": "SG8 AI × Photoshop Storyboard #8",
    "aspect": "landscape"
  },
  {
    "id": "arc-p31-1",
    "src": "/assets/archive/p31_01.webp",
    "brand": "sg8",
    "brandLabel": "SG8 Group",
    "projectId": "sg8-social-suite",
    "year": "2026",
    "title": "SG8 Group — Acara Buka Puasa Bersama Key Visual",
    "aspect": "landscape"
  },
  {
    "id": "arc-p33-1",
    "src": "/assets/archive/p33_01.webp",
    "brand": "emtek",
    "brandLabel": "Emtek Digital",
    "projectId": "emtek-vidio-fmcg",
    "year": "2025",
    "title": "Lervia Digital Ad Banner #1",
    "aspect": "landscape"
  },
  {
    "id": "arc-p33-2",
    "src": "/assets/archive/p33_02.webp",
    "brand": "emtek",
    "brandLabel": "Emtek Digital",
    "projectId": "emtek-vidio-fmcg",
    "year": "2025",
    "title": "Lervia Digital Ad Banner #2",
    "aspect": "portrait"
  },
  {
    "id": "arc-p34-1",
    "src": "/assets/archive/p34_01.webp",
    "brand": "emtek",
    "brandLabel": "Emtek Digital",
    "projectId": "emtek-xl-prioritas",
    "year": "2025",
    "title": "XL Prioritas eSIM KLY Banner #1",
    "aspect": "landscape"
  },
  {
    "id": "arc-p34-2",
    "src": "/assets/archive/p34_02.webp",
    "brand": "emtek",
    "brandLabel": "Emtek Digital",
    "projectId": "emtek-xl-prioritas",
    "year": "2025",
    "title": "XL Prioritas eSIM KLY Banner #2",
    "aspect": "landscape"
  },
  {
    "id": "arc-p35-1",
    "src": "/assets/archive/p35_01.webp",
    "brand": "emtek",
    "brandLabel": "Emtek Digital",
    "projectId": "emtek-soundrenaline",
    "year": "2025",
    "title": "Soundrenaline Key Visual & Ad #1",
    "aspect": "landscape"
  },
  {
    "id": "arc-p35-2",
    "src": "/assets/archive/p35_02.webp",
    "brand": "emtek",
    "brandLabel": "Emtek Digital",
    "projectId": "emtek-soundrenaline",
    "year": "2025",
    "title": "Soundrenaline Key Visual & Ad #2",
    "aspect": "landscape"
  },
  {
    "id": "arc-p36-1",
    "src": "/assets/archive/p36_01.webp",
    "brand": "emtek",
    "brandLabel": "Emtek Digital",
    "projectId": "emtek-vidio-fmcg",
    "year": "2025",
    "title": "Collagena Digital Ad Suite #1",
    "aspect": "landscape"
  },
  {
    "id": "arc-p36-2",
    "src": "/assets/archive/p36_02.webp",
    "brand": "emtek",
    "brandLabel": "Emtek Digital",
    "projectId": "emtek-vidio-fmcg",
    "year": "2025",
    "title": "Collagena Digital Ad Suite #2",
    "aspect": "portrait"
  },
  {
    "id": "arc-p37-1",
    "src": "/assets/archive/p37_01.webp",
    "brand": "emtek",
    "brandLabel": "Emtek Digital",
    "projectId": "emtek-vidio-fmcg",
    "year": "2025",
    "title": "OB Herbal — Vidio OTT L-Frame & Ticker Tape",
    "aspect": "landscape"
  },
  {
    "id": "arc-p39-1",
    "src": "/assets/archive/p39_01.webp",
    "brand": "emtek",
    "brandLabel": "Emtek Digital",
    "projectId": "emtek-vidio-fmcg",
    "year": "2025",
    "title": "Indofood Enaak — Pitch Key Visual & Leaderboard",
    "aspect": "landscape"
  },
  {
    "id": "arc-p40-1",
    "src": "/assets/archive/p40_01.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-selog-fleet",
    "year": "2025",
    "title": "SELOG 16th Anniversary Logo — Build The Future",
    "aspect": "square"
  },
  {
    "id": "arc-p40-2",
    "src": "/assets/archive/p40_02.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-trac-makassar",
    "year": "2025",
    "title": "TRAC Jelajah Makassar — OOH Billboard",
    "aspect": "landscape"
  },
  {
    "id": "arc-p40-3",
    "src": "/assets/archive/p40_03.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-selog-fleet",
    "year": "2025",
    "title": "SERA Office Wall Branding — Make a Move",
    "aspect": "landscape"
  },
  {
    "id": "arc-p40-4",
    "src": "/assets/archive/p40_04.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-selog-fleet",
    "year": "2025",
    "title": "TRAC Syariah — Corporate Event Stage Screen",
    "aspect": "landscape"
  },
  {
    "id": "arc-p40-5",
    "src": "/assets/archive/p40_05.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-selog-fleet",
    "year": "2025",
    "title": "TRAC Corporate Merchandise Pouch",
    "aspect": "square"
  },
  {
    "id": "arc-p41-1",
    "src": "/assets/archive/p41_01.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-trac-makassar",
    "year": "2025",
    "title": "TRAC Jelajah Makassar Campaign Asset #1",
    "aspect": "portrait"
  },
  {
    "id": "arc-p41-2",
    "src": "/assets/archive/p41_02.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-trac-makassar",
    "year": "2025",
    "title": "TRAC Jelajah Makassar Campaign Asset #2",
    "aspect": "portrait"
  },
  {
    "id": "arc-p41-3",
    "src": "/assets/archive/p41_03.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-trac-makassar",
    "year": "2025",
    "title": "TRAC Jelajah Makassar Campaign Asset #3",
    "aspect": "portrait"
  },
  {
    "id": "arc-p41-4",
    "src": "/assets/archive/p41_04.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-trac-makassar",
    "year": "2025",
    "title": "TRAC Jelajah Makassar Campaign Asset #4",
    "aspect": "portrait"
  },
  {
    "id": "arc-p41-5",
    "src": "/assets/archive/p41_05.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-trac-makassar",
    "year": "2025",
    "title": "TRAC Jelajah Makassar Campaign Asset #5",
    "aspect": "landscape"
  },
  {
    "id": "arc-p41-6",
    "src": "/assets/archive/p41_06.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-trac-makassar",
    "year": "2025",
    "title": "TRAC Jelajah Makassar Campaign Asset #6",
    "aspect": "landscape"
  },
  {
    "id": "arc-p42-1",
    "src": "/assets/archive/p42_01.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-selog-fleet",
    "year": "2025",
    "title": "TRAC Corporate Roll-Up Banner",
    "aspect": "portrait"
  },
  {
    "id": "arc-p42-2",
    "src": "/assets/archive/p42_02.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-selog-fleet",
    "year": "2025",
    "title": "TRAC Fleet Brochure Page #1",
    "aspect": "portrait"
  },
  {
    "id": "arc-p42-3",
    "src": "/assets/archive/p42_03.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-selog-fleet",
    "year": "2025",
    "title": "TRAC Fleet Brochure Page #2",
    "aspect": "portrait"
  },
  {
    "id": "arc-p42-4",
    "src": "/assets/archive/p42_04.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-selog-fleet",
    "year": "2025",
    "title": "TRAC Fleet Brochure Page #3",
    "aspect": "portrait"
  },
  {
    "id": "arc-p42-5",
    "src": "/assets/archive/p42_05.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-selog-fleet",
    "year": "2025",
    "title": "TRAC Fleet Brochure Page #4",
    "aspect": "portrait"
  },
  {
    "id": "arc-p42-6",
    "src": "/assets/archive/p42_06.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-selog-fleet",
    "year": "2025",
    "title": "TRAC Fleet Brochure Page #5",
    "aspect": "portrait"
  },
  {
    "id": "arc-p42-7",
    "src": "/assets/archive/p42_07.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-selog-fleet",
    "year": "2025",
    "title": "TRAC Fleet Brochure Page #6",
    "aspect": "portrait"
  },
  {
    "id": "arc-p42-8",
    "src": "/assets/archive/p42_08.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-selog-fleet",
    "year": "2025",
    "title": "TRAC Fleet Brochure Page #7",
    "aspect": "portrait"
  },
  {
    "id": "arc-p43-1",
    "src": "/assets/archive/p43_01.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-selog-fleet",
    "year": "2025",
    "title": "TRAC Bus Fleet Livery Technical Spec #1",
    "aspect": "landscape"
  },
  {
    "id": "arc-p43-2",
    "src": "/assets/archive/p43_02.webp",
    "brand": "sera",
    "brandLabel": "SERA · TRAC & SELOG",
    "projectId": "sera-selog-fleet",
    "year": "2025",
    "title": "TRAC Bus Fleet Livery Technical Spec #2",
    "aspect": "landscape"
  }
];

export function getArchiveByProject(projectId: string): ArchiveVisual[] {
  return VISUAL_ARCHIVE.filter((item) => item.projectId === projectId);
}
