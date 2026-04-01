const formatSlugToTitle = (slug: string) => {
  // Handle special cases for better display - format as "(Service) in (Service Area)"
  const titleMap: Record<string, string> = {
    "fencing": "Fence Installation & Replacement Scotland",
    "fence-repairs": "Fence Installation & Replacement Scotland",
    "decking": "Decking in Scotland",
    "gates": "Gates in Scotland",
    "sheds": "Sheds in Scotland",
    "garden-rooms": "Garden Rooms in Scotland",
    "custom-fence-construction-irvine": "Custom Fence Construction in Scotland",
    "wood-fence-installation-irvine": "Wood Fence Installation in Scotland",
    "fence-replacement-irvine": "Fence Replacement in Scotland",
    "garden-fence-installation-irvine": "Garden Fence Installation in Scotland",
    "composite-fencing-installation-irvine": "Composite Fencing Installation in Scotland",
    "chainlink-fencing-installation-irvine": "Chainlink Fencing Installation in Scotland",
    "timber-decking-irvine": "Timber Decking in Scotland",
    // Decking sub-pages
    "composite-decking-irvine": "Composite Decking in Scotland",
    "wooden-decking-irvine": "Wooden Decking in Scotland",
    // Fencing sub-pages
    "wooden-fencing-irvine": "Wooden Fencing in Scotland",
    "composite-fencing-irvine": "Composite Fencing in Scotland",
    "chainlink-fencing-irvine": "Chainlink Fencing in Scotland",
    "nylofor-fencing-irvine": "Nylofor Fencing in Scotland",
    "concrete-fencing-irvine": "Concrete Fencing in Scotland",
  };
  
  if (titleMap[slug]) {
    return titleMap[slug];
  }
  
  // Default fallback
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ") + " in Scotland";
};

const getServiceName = (slug: string) => {
  // Get the service name without location for subtitle
  const serviceMap: Record<string, string> = {
    "fencing": "fencing",
    "fence-repairs": "fence repairs",
    "decking": "decking",
    "gates": "gates",
    "sheds": "sheds",
    "garden-rooms": "garden rooms",
    "custom-fence-construction-irvine": "custom fence construction",
    "wood-fence-installation-irvine": "wood fence installation",
    "fence-replacement-irvine": "fence replacement",
    "garden-fence-installation-irvine": "garden fence installation",
    "composite-fencing-installation-irvine": "composite fencing installation",
    "chainlink-fencing-installation-irvine": "chainlink fencing installation",
    "timber-decking-irvine": "timber decking",
    "composite-decking-irvine": "composite decking",
    "wooden-decking-irvine": "wooden decking",
    "wooden-fencing-irvine": "wooden fencing",
    "composite-fencing-irvine": "composite fencing",
    "chainlink-fencing-irvine": "chainlink fencing",
    "nylofor-fencing-irvine": "nylofor fencing",
    "concrete-fencing-irvine": "concrete fencing",
  };
  
  return serviceMap[slug] || slug.split("-").join(" ");
};

const getSubtitle = (slug: string) => {
  const serviceName = getServiceName(slug);
  
  // Service-specific benefits
  const benefitsMap: Record<string, string> = {
    "fencing": "",
    "fence-repairs": "with expert repair services, quality materials, and professional craftsmanship. Restore your fencing to its best condition, ensuring your property remains secure and well-maintained.",
    "decking": "with professional installation, high-quality timber, and expert craftsmanship. Transform your outdoor space with beautiful, durable decking solutions.",
    "gates": "with professional installation, quality materials, and expert craftsmanship. Enhance your property's security and appearance with custom gate solutions.",
    "sheds": "with custom design, professional installation, and quality materials. Create practical and attractive storage solutions for your property.",
    "garden-rooms": "with professional installation, quality materials, and expert craftsmanship. Create versatile additional living spaces for work, relaxation, or entertainment.",
    "custom-fence-construction-irvine": "with bespoke design, professional installation, and quality materials. Get custom fencing solutions tailored to your specific needs and property style.",
    "wood-fence-installation-irvine": "with professional installation, high-quality timber, and expert craftsmanship. Enhance your property with natural, beautiful wooden fencing.",
    "fence-replacement-irvine": "with complete removal and professional installation of new, durable fencing. Get long-lasting solutions that will protect your property for years.",
    "garden-fence-installation-irvine": "with professional installation, quality materials, and expert craftsmanship. Enhance your garden with the perfect balance of privacy, security, and visual appeal.",
    "composite-fencing-installation-irvine": "with professional installation, low-maintenance materials, and expert craftsmanship. Get durable fencing that combines the look of wood with enhanced weather resistance.",
    "chainlink-fencing-installation-irvine": "with professional installation, cost-effective materials, and expert craftsmanship. Get practical security solutions with excellent visibility and strong boundaries.",
    "timber-decking-irvine": "with professional installation, high-quality timber, and expert craftsmanship. Transform your outdoor space into a functional and attractive area.",
    "composite-decking-irvine": "with professional installation, low-maintenance materials, and expert craftsmanship. Get beautiful decking that maintains its appearance for years with minimal upkeep.",
    "wooden-decking-irvine": "with professional installation, premium timber, and expert craftsmanship. Create a traditional and versatile outdoor space with natural beauty and warmth.",
    "wooden-fencing-irvine": "with professional installation, high-quality timber, and expert craftsmanship. Enhance your property with natural, beautiful wooden fencing that can be customized to match your style.",
    "composite-fencing-irvine": "with professional installation, low-maintenance materials, and expert craftsmanship. Get durable fencing that combines the look of wood with enhanced weather resistance.",
    "chainlink-fencing-irvine": "with professional installation, cost-effective materials, and expert craftsmanship. Get practical security solutions with excellent visibility and strong boundaries.",
    "nylofor-fencing-irvine": "with professional installation, modern materials, and expert craftsmanship. Get secure privacy solutions with excellent weather resistance and contemporary appearance.",
    "concrete-fencing-irvine": "with professional installation, maximum durability materials, and expert craftsmanship. Get long-lasting protection with minimal maintenance for both residential and commercial properties.",
  };
  
  // Special handling for fencing service
  if (slug === "fencing") {
    return "Need a new fence or a broken one repaired? We provide the best fencing services in Scotland and Glasgow";
  }
  
  const benefits = benefitsMap[slug] || "with professional installation, expert craftsmanship, and quality materials. Transform your property with durable, secure solutions tailored to your needs.";
  
  return `We provide ${serviceName} in Scotland and Glasgow and the surrounding area ${benefits}`;
};

import { PhoneLink } from "@/components/PhoneLink";
import { RatingDisplay } from "@/sections/ExperienceSection/components/RatingDisplay";
import { useState, useEffect } from "react";
import { CANONICAL_PHONE_TEL, TRACKING_PHONE_TEL } from "@/utils/phoneTracking";
import { trackPhone } from "@/utils/analytics";

interface HeroContentProps {
  slug?: string;
}

export const HeroContent = ({ slug }: HeroContentProps) => {
  const title = slug ? formatSlugToTitle(slug) : "Service in Scotland";
  const subtitle = slug ? getSubtitle(slug) : "We provide services in Scotland and Glasgow and the surrounding area.";
  const [telHref, setTelHref] = useState(`tel:${CANONICAL_PHONE_TEL}`);

  useEffect(() => {
    // Replace with tracking number after component mounts (client-side only)
    setTelHref(`tel:${TRACKING_PHONE_TEL}`);
  }, []);

  const handlePhoneClick = () => {
    trackPhone("service-hero");
  };

  // Split title to make "Scotland" green
  const renderTitle = () => {
    const parts = title.split(/(Scotland)/i);
    return parts.map((part, index) => {
      if (part.toLowerCase() === "Scotland") {
        return (
          <span key={index} className="text-[#16a34a]">
            {part}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="box-border caret-transparent text-center w-full mb-[30px] mx-auto md:w-4/5 md:mb-[50px]">
      <h1 className="text-white text-[38px] font-bold box-border caret-transparent leading-[49.4px] mb-5 md:text-[68px] md:leading-[88.4px]">
        {renderTitle()}
      </h1>
      <p className="text-slate-200 box-border caret-transparent max-w-full mx-auto md:max-w-[70%] mb-6 md:mb-8">
        {subtitle}
      </p>
      <div className="flex justify-center">
        <a
          href={telHref}
          onClick={handlePhoneClick}
          className="inline-flex items-center gap-x-4 text-white bg-[#16a34a] hover:bg-[#22c55e] px-8 py-4 md:px-10 md:py-5 rounded-[100px] font-semibold transition-colors duration-300 text-lg md:text-xl lg:text-2xl"
        >
          <img
            src="https://c.animaapp.com/mhooxuovKXaEfR/assets/670f86de88858acaf330ddd9_phone.svg"
            alt="Phone"
            className="h-6 w-6 md:h-7 md:w-7 lg:h-8 lg:w-8 brightness-0 invert"
          />
          <span>Tap to call now</span>
        </a>
      </div>
      <div className="flex justify-center mt-6 md:mt-8">
        <RatingDisplay />
      </div>
    </div>
  );
};
