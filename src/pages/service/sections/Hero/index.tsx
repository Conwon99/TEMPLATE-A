import { HeroContent } from "@/pages/service/sections/Hero/components/HeroContent";

interface HeroProps {
  slug?: string;
}

const getHeroBackgroundImage = (slug?: string): string => {
  if (!slug) return "/services-hero.webp";
  
  // Decking images
  if (slug === "decking" || slug === "timber-decking-irvine" || slug === "composite-decking-irvine" || slug === "wooden-decking-irvine" || slug === "deck-construction-irvine" || slug === "patio-construction-irvine" || slug === "deck-repair-irvine" || slug === "deck-replacement-irvine" || slug === "deck-design-irvine" || slug === "patio-decks-irvine" || slug === "patio-design-irvine") {
    return "/decking-hero.jpg";
  }
  
  // Fence repairs and general repairs/maintenance
  if (slug === "fence-repairs" || slug === "fence-replacement-irvine" || slug === "repairs-and-maintenance-irvine") {
    return "/fencing-hero.jpg";
  }
  
  // Landscape installations and outdoor steps
  if (slug === "landscape-installations-irvine" || slug === "outdoor-step-construction-irvine") {
    return "/decking-hero.jpg";
  }
  
  // Gates
  if (slug === "gates") {
    return "/ABOUTMCINES.webp";
  }
  
  // Sheds
  if (slug === "sheds" || slug === "cabin-design-and-building-irvine" || slug === "custom-shed-design-irvine" || slug === "storage-shed-design-and-building-irvine") {
    return "/shed.jpg";
  }
  
  // Garden rooms
  if (slug === "garden-rooms") {
    return "/gardenroom.jpg";
  }
  
  // Fencing (general) - default for all fencing-related services
  if (
    slug === "fencing" ||
    slug === "custom-fence-construction-irvine" ||
    slug === "wood-fence-installation-irvine" ||
    slug === "wooden-fencing-irvine" ||
    slug === "garden-fence-installation-irvine" ||
    slug === "composite-fencing-installation-irvine" ||
    slug === "composite-fencing-irvine" ||
    slug === "chainlink-fencing-installation-irvine" ||
    slug === "chainlink-fencing-irvine" ||
    slug === "nylofor-fencing-irvine" ||
    slug === "concrete-fencing-irvine" ||
    slug === "fence-design-irvine" ||
    slug === "privacy-fence-installation-irvine" ||
    slug === "security-fencing-and-metal-cage-installation-irvine"
  ) {
    return "/fencing-hero.jpg";
  }
  
  // Default fallback
  return "/services-hero.webp";
};

export const Hero = ({ slug }: HeroProps) => {
  const backgroundImage = getHeroBackgroundImage(slug);
  
  return (
    <section className="box-border caret-transparent pt-[100px] md:pt-[120px]">
      <div 
        className="relative bg-no-repeat bg-cover bg-center bg-gray-900 box-border caret-transparent mx-[15px] pt-[100px] pb-[120px] rounded-[20px] md:pt-[180px] md:pb-[230px] overflow-hidden"
        style={{
          backgroundImage: `url('${backgroundImage}')`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/85 via-gray-900/65 to-gray-900/85 rounded-[20px]"></div>
        <div className="relative z-10 box-border caret-transparent max-w-[1540px] mx-auto px-[15px] md:px-[30px] before:accent-auto before:caret-transparent before:text-neutral-600 before:table before:text-lg before:not-italic before:normal-nums before:font-medium before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-[27px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-manrope after:accent-auto after:caret-transparent after:clear-both after:text-neutral-600 after:table after:text-lg after:not-italic after:normal-nums after:font-medium after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-[27px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-manrope">
          <HeroContent slug={slug} />
        </div>
      </div>
    </section>
  );
};
