import { getProjectImagePrefix } from "./MainImage";
import { getProjectBySlug } from "@/data/projects";

export interface ProjectImage {
  src: string;
  alt: string;
}

const projectHeroImages: Record<
  string,
  { src: string; alt: string }
> = {
  "new-roof-installation": {
    src: "/projects/fb-project-1.webp",
    alt: "New roof installation by AR Roofing and Roughcasting in Scotland",
  },
  "roof-repairs-storm-damage": {
    src: "/projects/fb-project-2.webp",
    alt: "Roof repairs for storm damage by AR Roofing and Roughcasting in Scotland",
  },
  "roughcast-application": {
    src: "/projects/fb-project-3.webp",
    alt: "Roughcast application by AR Roofing and Roughcasting in Scotland",
  },
  "chimney-roughcast-repairs": {
    src: "/projects/fb-project-4.webp",
    alt: "Chimney roughcast repairs by AR Roofing and Roughcasting in Scotland",
  },
  "gutter-repairs-renewal": {
    src: "/projects/fb-project-5.webp",
    alt: "Gutter repairs and renewal by AR Roofing and Roughcasting in Scotland",
  },
  "slate-roof-replacement": {
    src: "/projects/fb-project-6.webp",
    alt: "Slate roof replacement by AR Roofing and Roughcasting in Scotland",
  },
};

export const getProjectImages = (slug?: string): ProjectImage[] => {
  if (!slug) return [];

  const imagePrefix = getProjectImagePrefix(slug);
  
  // Define how many images each project has (including the main hero image)
  const projectImageCounts: Record<string, number> = {
    "new-roof-installation": 1,
    "roof-repairs-storm-damage": 1,
    "roughcast-application": 1,
    "chimney-roughcast-repairs": 1,
    "gutter-repairs-renewal": 1,
    "slate-roof-replacement": 1,
  };

  const imageCount = projectImageCounts[slug] || 1;
  
  // For now, all projects use single images from Facebook
  const usesThreeDigitNumbering = false;

  const images: ProjectImage[] = [];

  // Add main image first
  const mainImage = projectHeroImages[slug];
  const projectData = getProjectBySlug(slug);
  
  if (mainImage) {
    images.push(mainImage);
  } else if (projectData) {
    images.push({
      src: projectData.imageUrl,
      alt: projectData.imageAlt,
    });
  }

  // Add thumbnail images
  const startNumber = usesThreeDigitNumbering ? 1 : 2;
  for (let i = 0; i < imageCount - 1; i++) {
    const number = startNumber + i;
    const formattedNumber = usesThreeDigitNumbering 
      ? number.toString().padStart(3, "0")
      : number.toString();
    
    // Generate alt text
    let altText = "";
    if (slug.includes("new-roof-installation")) {
      altText = `New roof installation project ${number} completed by AR Roofing and Roughcasting in Scotland`;
    } else if (slug.includes("roof-repairs-storm-damage")) {
      altText = `Roof repairs for storm damage project ${number} completed by AR Roofing and Roughcasting in Scotland`;
    } else if (slug.includes("roughcast-application")) {
      altText = `Roughcast application project ${number} completed by AR Roofing and Roughcasting in Scotland`;
    } else if (slug.includes("chimney-roughcast-repairs")) {
      altText = `Chimney roughcast repairs project ${number} completed by AR Roofing and Roughcasting in Scotland`;
    } else if (slug.includes("gutter-repairs-renewal")) {
      altText = `Gutter repairs and renewal project ${number} completed by AR Roofing and Roughcasting in Scotland`;
    } else if (slug.includes("slate-roof-replacement")) {
      altText = `Slate roof replacement project ${number} completed by AR Roofing and Roughcasting in Scotland`;
    } else {
      altText = `Roofing and roughcasting project ${number} completed by AR Roofing and Roughcasting in Scotland`;
    }

    images.push({
      src: `/projects/${imagePrefix}-${formattedNumber}.webp`,
      alt: altText,
    });
  }

  return images;
};

