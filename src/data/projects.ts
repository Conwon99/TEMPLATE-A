export interface Project {
  slug: string;
  title: string;
  headline: string;
  location: string;
  date: string;
  category: "building" | "landscaping";
  imageUrl: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  challenge?: string;
  solution?: string;
  solutionPoints?: string[];
  result?: string;
}

export const projects: Project[] = [
  // Roofing Projects
  {
    slug: "new-roof-installation",
    title: "New Roof Installation",
    headline: "New Roof Installation",
    location: "Scotland, Scotland",
    date: "January 2026",
    category: "building",
    imageUrl: "/projects/fb-project-1.webp",
    imageAlt: "New roof installation by AR Roofing and Roughcasting in Scotland",
    seoTitle: "New Roof Installation Scotland | AR Roofing and Roughcasting",
    seoDescription: "View our completed new roof installation in Scotland. Expert roofing services delivering quality roof replacement and installation.",
    challenge: "The client required a complete roof replacement due to age and weather damage. The project needed expert roofing installation to ensure structural integrity, weatherproofing, and long-term durability.",
    solution: "We completed a full roof replacement using quality materials and proven roofing techniques. From removing the old roof to installing the new one, every aspect of this project was completed with attention to detail and professional craftsmanship.",
    solutionPoints: [
      "Complete roof removal and replacement",
      "Quality roofing materials",
      "Expert installation techniques",
      "Weatherproofing and insulation",
      "Professional finishing and cleanup"
    ],
    result: "The new roof provides excellent protection and enhances the property's appearance. The client is delighted with the quality of workmanship and the peace of mind that comes with a professionally installed roof."
  },
  {
    slug: "roof-repairs-storm-damage",
    title: "Roof Repairs - Storm Damage",
    headline: "Roof Repairs - Storm Damage",
    location: "Scotland, Scotland",
    date: "December 2025",
    category: "building",
    imageUrl: "/projects/fb-project-2.webp",
    imageAlt: "Roof repairs for storm damage by AR Roofing and Roughcasting in Scotland",
    seoTitle: "Roof Repairs Storm Damage Scotland | AR Roofing and Roughcasting",
    seoDescription: "Emergency roof repair services for storm-damaged roofs. Expert repairs for missing tiles, leaks, and structural damage.",
    challenge: "Severe weather had caused significant damage to the roof, with missing tiles and potential leaks. The client needed urgent repairs to prevent further water damage and restore the roof's protective function.",
    solution: "We quickly assessed the damage and carried out emergency roof repairs, replacing missing tiles, repairing damaged areas, and ensuring the roof was watertight. Our rapid response prevented further damage to the property interior.",
    solutionPoints: [
      "Emergency roof assessment",
      "Missing tile replacement",
      "Leak detection and repair",
      "Structural damage repair",
      "Weatherproofing restoration"
    ],
    result: "The roof repairs restored full protection to the property. The client was impressed with our quick response time and quality workmanship, ensuring their home is now secure and protected from the elements."
  },
  {
    slug: "roughcast-application",
    title: "Roughcast Application",
    headline: "Roughcast Application",
    location: "Scotland, Scotland",
    date: "December 2025",
    category: "landscaping",
    imageUrl: "/projects/fb-project-3.webp",
    imageAlt: "Roughcast application by AR Roofing and Roughcasting in Scotland",
    seoTitle: "Roughcast Application Scotland | AR Roofing and Roughcasting",
    seoDescription: "Professional roughcast application services. Expert roughcasting for all types of properties in Scotland.",
    challenge: "The client wanted to refresh the exterior of their property with a new roughcast finish. The project required expert application to ensure a smooth, durable finish that would protect and enhance the building's appearance.",
    solution: "We applied a high-quality roughcast finish to the property exterior, carefully preparing the surface and applying the material with skill and precision. The new roughcast provides excellent weather protection and a fresh, modern appearance.",
    solutionPoints: [
      "Surface preparation and priming",
      "Expert roughcast application",
      "Quality materials and techniques",
      "Smooth, even finish",
      "Professional cleanup"
    ],
    result: "The property now has a beautiful, durable roughcast finish that enhances its appearance and provides excellent weather protection. The client is delighted with the transformation and quality of work."
  },
  {
    slug: "chimney-roughcast-repairs",
    title: "Chimney Roughcast Repairs",
    headline: "Chimney Roughcast Repairs",
    location: "Scotland, Scotland",
    date: "November 2025",
    category: "building",
    imageUrl: "/projects/fb-project-4.webp",
    imageAlt: "Chimney roughcast repairs by AR Roofing and Roughcasting in Scotland",
    seoTitle: "Chimney Roughcast Repairs Scotland | AR Roofing and Roughcasting",
    seoDescription: "Expert chimney roughcast repair services. Professional repairs and restoration for damaged chimney roughcast.",
    challenge: "The chimney roughcast had deteriorated over time, with cracks and areas of damage that could lead to water ingress. The client needed professional repairs to restore protection and appearance.",
    solution: "We carefully repaired the damaged chimney roughcast, matching the existing finish and ensuring a seamless repair. The restored roughcast now provides full protection and maintains the property's aesthetic appeal.",
    solutionPoints: [
      "Damage assessment",
      "Chimney roughcast repair",
      "Color and texture matching",
      "Weatherproofing restoration",
      "Seamless finish"
    ],
    result: "The chimney roughcast has been fully restored, providing excellent protection and maintaining the property's appearance. The client is pleased with the quality of the repair work."
  },
  {
    slug: "gutter-repairs-renewal",
    title: "Gutter Repairs & Renewal",
    headline: "Gutter Repairs & Renewal",
    location: "Scotland, Scotland",
    date: "October 2025",
    category: "building",
    imageUrl: "/projects/fb-project-5.webp",
    imageAlt: "Gutter repairs and renewal by AR Roofing and Roughcasting in Scotland",
    seoTitle: "Gutter Repairs Renewal Scotland | AR Roofing and Roughcasting",
    seoDescription: "Professional gutter repair and renewal services. Expert PVC and gutter work to protect your property from water damage.",
    challenge: "The property's gutters were blocked, damaged, and no longer functioning effectively, causing potential water damage to the property. The client needed either repairs or complete renewal to restore proper water drainage.",
    solution: "We assessed the gutters and carried out necessary repairs, replacing damaged sections and ensuring proper installation. Where needed, we renewed entire gutter runs with quality PVC materials, ensuring effective water drainage and long-term durability.",
    solutionPoints: [
      "Gutter inspection and assessment",
      "Blockage removal and cleaning",
      "Damage repair or replacement",
      "PVC gutter installation",
      "Proper drainage restoration"
    ],
    result: "The gutters now function perfectly, effectively channeling water away from the property and preventing water damage. The client is satisfied with the improved drainage and appearance."
  },
  {
    slug: "slate-roof-replacement",
    title: "Slate Roof Replacement",
    headline: "Slate Roof Replacement",
    location: "Scotland, Scotland",
    date: "September 2025",
    category: "building",
    imageUrl: "/projects/fb-project-6.webp",
    imageAlt: "Slate roof replacement by AR Roofing and Roughcasting in Scotland",
    seoTitle: "Slate Roof Replacement Scotland | AR Roofing and Roughcasting",
    seoDescription: "Professional slate roof replacement services. Expert installation of new slate roofs using quality materials.",
    challenge: "The existing slate roof had reached the end of its lifespan, with many broken or missing slates. The client wanted a complete slate roof replacement to restore protection and enhance the property's traditional appearance.",
    solution: "We completed a full slate roof replacement, carefully removing the old slates and installing a new slate roof using quality materials and traditional techniques. The new roof maintains the property's character while providing modern protection and durability.",
    solutionPoints: [
      "Complete slate roof removal",
      "Quality slate selection",
      "Expert slate installation",
      "Traditional roofing techniques",
      "Leadwork and finishing"
    ],
    result: "The new slate roof beautifully restores the property's traditional character while providing excellent protection. The client is delighted with the craftsmanship and the enhanced appearance of their home."
  },
];

export const getProjectBySlug = (slug: string | undefined): Project | undefined => {
  if (!slug) return undefined;
  return projects.find((project) => project.slug === slug);
};

export const getBuildingProjects = (): Project[] => {
  return projects.filter((project) => project.category === "building");
};

export const getLandscapingProjects = (): Project[] => {
  return projects.filter((project) => project.category === "landscaping");
};

// Legacy functions for backward compatibility
export const getFencingProjects = (): Project[] => {
  return [];
};

export const getDeckingProjects = (): Project[] => {
  return [];
};

