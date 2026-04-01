import { getProjectBySlug } from "@/data/projects";

const projectHeroImages: Record<
  string,
  { src: string; alt: string; projectNumber: string; imagePrefix: string }
> = {
  "new-roof-installation": {
    src: "/projects/fb-project-1.webp",
    alt: "New roof installation by AR Roofing and Roughcasting in Scotland",
    projectNumber: "001",
    imagePrefix: "fb-project-1",
  },
  "roof-repairs-storm-damage": {
    src: "/projects/fb-project-2.webp",
    alt: "Roof repairs for storm damage by AR Roofing and Roughcasting in Scotland",
    projectNumber: "002",
    imagePrefix: "fb-project-2",
  },
  "roughcast-application": {
    src: "/projects/fb-project-3.webp",
    alt: "Roughcast application by AR Roofing and Roughcasting in Scotland",
    projectNumber: "003",
    imagePrefix: "fb-project-3",
  },
  "chimney-roughcast-repairs": {
    src: "/projects/fb-project-4.webp",
    alt: "Chimney roughcast repairs by AR Roofing and Roughcasting in Scotland",
    projectNumber: "004",
    imagePrefix: "fb-project-4",
  },
  "gutter-repairs-renewal": {
    src: "/projects/fb-project-5.webp",
    alt: "Gutter repairs and renewal by AR Roofing and Roughcasting in Scotland",
    projectNumber: "005",
    imagePrefix: "fb-project-5",
  },
  "slate-roof-replacement": {
    src: "/projects/fb-project-6.webp",
    alt: "Slate roof replacement by AR Roofing and Roughcasting in Scotland",
    projectNumber: "006",
    imagePrefix: "fb-project-6",
  },
};

interface MainImageProps {
  slug?: string;
  onImageClick?: () => void;
}

export const MainImage = ({ slug, onImageClick }: MainImageProps) => {
  const projectData = getProjectBySlug(slug);
  const project =
    (slug && projectHeroImages[slug]) ??
    (projectData ? {
      src: projectData.imageUrl,
      alt: projectData.imageAlt,
      projectNumber: "001",
      imagePrefix: "project-1",
    } : projectHeroImages["new-roof-installation"]);

  return (
    <button
      onClick={onImageClick}
      aria-label="open lightbox"
      className="box-border caret-transparent block h-full max-w-full w-full overflow-hidden rounded-[20px] hover:opacity-90 transition-opacity cursor-pointer p-0 border-0 bg-transparent"
    >
      <img
        src={project.src}
        alt={project.alt}
        className="box-border caret-transparent inline-block h-full max-w-full object-cover w-full"
      />
    </button>
  );
};

export const getProjectNumber = (slug?: string): string => {
  const projectData = getProjectBySlug(slug);
  const project =
    (slug && projectHeroImages[slug]) ??
    (projectData ? {
      src: projectData.imageUrl,
      alt: projectData.imageAlt,
      projectNumber: "001",
      imagePrefix: "project-1",
    } : projectHeroImages["new-roof-installation"]);
  return project.projectNumber;
};

export const getProjectImagePrefix = (slug?: string): string => {
  const projectData = getProjectBySlug(slug);
  const project =
    (slug && projectHeroImages[slug]) ??
    (projectData ? {
      src: projectData.imageUrl,
      alt: projectData.imageAlt,
      projectNumber: "001",
      imagePrefix: "project-1",
    } : projectHeroImages["new-roof-installation"]);
  return project.imagePrefix || `project-${project.projectNumber}`;
};
