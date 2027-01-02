import type { Project } from '../types/project';

import songWritingStudioDesktop from '../assets/projects/songwriting-studio/desktop-lib.png';
import songWritingStudioMobile from '../assets/projects/songwriting-studio/mobile-song-lyrics.png';

export const projects: Project[] = [
  {
    slug: 'songwriting-studio',
    metaDescription:
      'Explore how I designed and built Songwriting Studio, a local-first songwriting application using React, TypeScript and IndexedDB.',
    tagline: 'From idea to everyday tool.',
    projectTitle: 'Songwriting Studio',
    description:
      'A local-first songwriting workspace that brings lyrics, chord progressions, recordings and notes together in one place. Built to keep creative ideas organized and accessible, with browser-based storage, audio playback and backup functionality.',
    tools: ['React', 'TypeScript', 'Vite', 'Vitest', 'IndexedDB', 'Dexie.js', 'WaveSurfer.js'],
    caseStudyLink: '/projects/songwriting-studio',
    liveAppLink: 'https://studio.chrisarsenault.tech',
    githubLink: 'https://github.com/chrisstanarsenault/song-writing-studio',
    images: {
      desktop: {
        src: songWritingStudioDesktop,
        alt: 'Songwriting Studio desktop song library',
      },
      mobile: {
        src: songWritingStudioMobile,
        alt: 'Songwriting Studio mobile lyrics editor',
      },
    },
  },
];
