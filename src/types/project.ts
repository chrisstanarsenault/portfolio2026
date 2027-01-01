import type { ImageMetadata } from 'astro';

export interface ProjectImages {
  desktop: {
    src: ImageMetadata;
    alt: string;
  };
  mobile: {
    src: ImageMetadata;
    alt: string;
  };
}

export interface Project {
  tagline: string;
  projectTitle: string;
  description: string;
  tools: string[];
  caseStudyLink: string;
  liveAppLink?: string;
  githubLink?: string;
  images: ProjectImages;
}
