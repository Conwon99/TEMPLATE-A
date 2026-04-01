import { PhoneLink } from "@/components/PhoneLink";
import { useState, useEffect } from "react";
import { CANONICAL_PHONE_TEL, TRACKING_PHONE_TEL } from "@/utils/phoneTracking";
import { trackPhone } from "@/utils/analytics";

interface ServiceInfoProps {
  slug?: string;
}

export const ServiceInfo = ({ slug }: ServiceInfoProps = {}) => {
  const isDecking = slug === "decking" || slug === "timber-decking-irvine" || slug === "composite-decking-irvine" || slug === "wooden-decking-irvine";
  const isFencing = slug === "fencing" || slug === "custom-fence-construction-irvine" || slug === "wood-fence-installation-irvine" || slug === "garden-fence-installation-irvine" || slug === "composite-fencing-installation-irvine" || slug === "chainlink-fencing-installation-irvine" || slug === "wooden-fencing-irvine" || slug === "composite-fencing-irvine" || slug === "chainlink-fencing-irvine" || slug === "nylofor-fencing-irvine" || slug === "concrete-fencing-irvine";
  const isFenceRepairs = slug === "fence-repairs" || slug === "fence-replacement-irvine";
  const isGates = slug === "gates";
  const isSheds = slug === "sheds";
  const isGardenRooms = slug === "garden-rooms";
  
  // Specific service types
  const isCustomFence = slug === "custom-fence-construction-irvine";
  const isWoodFence = slug === "wood-fence-installation-irvine" || slug === "wooden-fencing-irvine";
  const isFenceReplacement = slug === "fence-replacement-irvine";
  const isGardenFence = slug === "garden-fence-installation-irvine";
  const isCompositeFence = slug === "composite-fencing-installation-irvine" || slug === "composite-fencing-irvine";
  const isChainlinkFence = slug === "chainlink-fencing-installation-irvine" || slug === "chainlink-fencing-irvine";
  const isNyloforFence = slug === "nylofor-fencing-irvine";
  const isConcreteFence = slug === "concrete-fencing-irvine";
  const isTimberDecking = slug === "timber-decking-irvine";
  const isCompositeDecking = slug === "composite-decking-irvine";
  const isWoodenDecking = slug === "wooden-decking-irvine";

  const ServiceCTA = () => {
    const [telHref, setTelHref] = useState(`tel:${CANONICAL_PHONE_TEL}`);

    useEffect(() => {
      // Replace with tracking number after component mounts (client-side only)
      setTelHref(`tel:${TRACKING_PHONE_TEL}`);
    }, []);

    const handlePhoneClick = () => {
      trackPhone("service-detail");
    };

    return (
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
    );
  };

  const getTitle = () => {
    if (isCompositeDecking) return "Need Expert Composite Decking In Scotland?";
    if (isWoodenDecking) return "Need Expert Wooden Decking In Scotland?";
    if (isNyloforFence) return "Need Expert Nylofor Fencing In Scotland?";
    if (isConcreteFence) return "Need Expert Concrete Fencing In Scotland?";
    if (isCustomFence) return "Need Expert Custom Fence Construction In Scotland?";
    if (isWoodFence) return "Need Expert Wood Fence Installation In Scotland?";
    if (isFenceReplacement) return "Need Expert Fence Replacement In Scotland?";
    if (isGardenFence) return "Need Expert Garden Fence Installation In Scotland?";
    if (isCompositeFence) return "Need Expert Composite Fencing Installation In Scotland?";
    if (isChainlinkFence) return "Need Expert Chainlink Fencing Installation In Scotland?";
    if (isTimberDecking) return "Need Expert Timber Decking In Scotland?";
    if (isDecking) return "Need Expert Decking In Scotland?";
    if (isFencing) return "Need Expert Fencing In Scotland?";
    if (isFenceRepairs) return "Need Expert Fence Repairs In Scotland?";
    if (isGates) return "Need Expert Gates In Scotland?";
    if (isSheds) return "Need Expert Sheds In Scotland?";
    if (isGardenRooms) return "Need Expert Garden Rooms In Scotland?";
    return "Need Expert Services In Scotland?";
  };

  const getDescription = () => {
    if (isCompositeDecking) return "Professional composite decking installation in Scotland. Our composite decking offers the beauty of wood with enhanced durability and minimal maintenance. Perfect for properties requiring a long-lasting, weather-resistant decking solution that maintains its appearance for years.";
    if (isWoodenDecking) return "Professional wooden decking installation in Scotland using high-quality timber. Our wooden decking provides natural beauty and warmth, creating a traditional and versatile outdoor space. We use premium timber that can be customized to match your property's style and preferences.";
    if (isNyloforFence) return "Nylofor fencing installation in Scotland providing modern, secure privacy solutions. Our nylofor fencing offers excellent privacy and weather resistance with a contemporary appearance. This durable fencing material is perfect for properties requiring both security and aesthetic appeal.";
    if (isConcreteFence) return "Concrete fencing installation in Scotland offering maximum durability and security. Our concrete fencing provides long-lasting protection with minimal maintenance, making it ideal for properties requiring robust, permanent boundary solutions. Perfect for both residential and commercial applications.";
    if (isCustomFence) return "Our custom fence construction services in Scotland provide bespoke fencing solutions tailored to your specific needs. We work closely with you to design and build fences that match your property's style, whether you need privacy, security, or aesthetic appeal.";
    if (isWoodFence) return "Professional wood fence installation in Scotland using high-quality timber. Our wooden fencing offers natural beauty and can be customized to match your property's style, providing both security and aesthetic appeal.";
    if (isFenceReplacement) return "Expert fence replacement services in Scotland. When your existing fence is beyond repair, we provide complete replacement services, removing old fencing and installing new, durable solutions that will last for years.";
    if (isGardenFence) return "Garden fence installation in Scotland designed to enhance your outdoor space. Our garden fencing solutions provide the perfect balance of privacy, security, and visual appeal for your garden and property boundaries.";
    if (isCompositeFence) return "Composite fencing installation in Scotland offering low-maintenance and durable solutions. Our composite fencing combines the look of wood with enhanced weather resistance, perfect for properties requiring minimal upkeep.";
    if (isChainlinkFence) return "Chainlink fencing installation in Scotland providing cost-effective and practical security solutions. Our chainlink fencing offers excellent visibility while maintaining strong boundaries and security for your property.";
    if (isTimberDecking) return "Professional timber decking installation in Scotland. We use high-quality timber to create beautiful, durable decking that transforms your outdoor space into a functional and attractive area for relaxation and entertainment.";
    if (isDecking) return "Our decking installation services are designed to transform your outdoor space with durable, high-quality timber decking. Whether you need decking for your garden, patio, or commercial property, we offer various materials and styles to suit your needs and enhance your outdoor living area.";
    if (isFencing) return "";
    if (isFenceRepairs) return "Expert repair services for all types of fencing. We fix damage, replace sections, and restore your fencing to its best condition, ensuring your property remains secure and well-maintained.";
    if (isGates) return "Supply and installation of gates for all purposes. From garden gates to secure access gates, we provide quality gate solutions to match your needs and enhance your property's security and appearance.";
    if (isSheds) return "Custom sheds designed and built to match your requirements. Professional installation of quality sheds for storage and garden use, providing practical and attractive solutions for your outdoor space.";
    if (isGardenRooms) return "Create additional living space with our professional garden room installations. High-quality garden rooms designed to enhance your outdoor living experience, providing versatile spaces for work, relaxation, or entertainment.";
    return "Our services are designed to provide your property with durable, weather-resistant solutions that enhance its look. We offer various materials and styles to suit your needs.";
  };

  return (
    <div className="items-start box-border caret-transparent gap-x-5 flex flex-col justify-start gap-y-5 md:gap-x-[50px] md:gap-y-[50px]">
      <div className="box-border caret-transparent">
        <h2 className="text-white text-[22px] font-bold box-border caret-transparent leading-[30.8px] mb-2.5 md:text-[34px] md:leading-[40.8px] md:mb-[30px]">
          {getTitle()}
        </h2>
        {(isCompositeDecking || isWoodenDecking) && (
          <p className="text-gray-200 box-border caret-transparent mb-3">
            <a href="/service/decking" className="text-[#15803d] hover:underline font-medium">
              ← Back to Decking Services
            </a>
          </p>
        )}
        {(slug === "wooden-fencing-irvine" || slug === "composite-fencing-irvine" || slug === "chainlink-fencing-irvine" || isNyloforFence || isConcreteFence) && (
          <p className="text-gray-200 box-border caret-transparent mb-3">
            <a href="/service/fencing" className="text-[#15803d] hover:underline font-medium">
              ← Back to Fencing Services
            </a>
          </p>
        )}
        <p className="text-gray-200 box-border caret-transparent mb-5 md:mb-6">
          {getDescription()}
        </p>
        {isFencing && !isWoodFence && !isCompositeFence && !isChainlinkFence && !isNyloforFence && !isConcreteFence && (
          <div className="mb-5 md:mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <div className="flex flex-col bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
                <div className="w-full h-48 md:h-56 overflow-hidden">
                  <img
                    src="/projects/fb-project-1.webp"
                    alt="Professional building and construction work by Brickland Builders & Landscapers Ltd in Johnstone"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-white text-lg font-semibold mb-2 flex items-center justify-center gap-2">
                    <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Fence Installation
                  </h3>
                  <p className="text-gray-300 text-sm">Professional installation of durable, secure fencing for your property</p>
                </div>
              </div>
              <div className="flex flex-col bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
                <div className="w-full h-48 md:h-56 overflow-hidden">
                  <img
                    src="/projects/fb-project-3.webp"
                    alt="Professional landscaping and garden transformation by Brickland Builders & Landscapers Ltd in Johnstone"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-white text-lg font-semibold mb-2 flex items-center justify-center gap-2">
                    <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Fence Repair
                  </h3>
                  <p className="text-gray-300 text-sm">Expert repair services to restore your fencing to perfect condition</p>
                </div>
              </div>
              <div className="flex flex-col bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
                <div className="w-full h-48 md:h-56 overflow-hidden">
                  <img
                    src="/projects/fb-project-2.webp"
                    alt="Professional home extension and building work by Brickland Builders & Landscapers Ltd in Johnstone"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-white text-lg font-semibold mb-2 flex items-center justify-center gap-2">
                    <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Fence Replacements
                  </h3>
                  <p className="text-gray-300 text-sm">Complete replacement services with new, durable fencing solutions</p>
                </div>
              </div>
            </div>
          </div>
        )}
        <p className="text-gray-200 box-border caret-transparent mb-5 md:mb-6">
          {isDecking && "At Scotland Fencing Group, we understand that decking is more than just an outdoor surface - it's an extension of your living space. Our decking installations in Scotland and Glasgow are designed to create beautiful, functional areas where you can relax, entertain, and enjoy your garden year-round. We work with both timber and composite materials, each offering unique benefits for different applications and preferences."}
          {isFenceRepairs && "When your fencing needs attention, our expert repair services in Scotland can restore it to perfect condition. We handle all types of fence repairs, from minor damage to complete section replacements. Our team quickly identifies issues and provides cost-effective solutions that extend the life of your fencing while maintaining its appearance and functionality."}
          {isGates && "Gates are an essential element of property security and access control. Our gate installation services in Scotland cover everything from garden gates to secure access gates, all designed to complement your property's style while providing reliable security. We work with various materials and designs to create gates that are both functional and attractive."}
          {isSheds && "Custom sheds provide valuable storage space and can enhance your property's functionality. Our shed building services in Scotland create practical, attractive storage solutions tailored to your specific needs. Whether you need a small garden shed or a larger storage building, we design and construct sheds that are built to last and complement your property."}
          {isGardenRooms && "Garden rooms offer versatile additional living space that can be used for work, relaxation, or entertainment. Our garden room installations in Scotland and Glasgow create comfortable, well-insulated spaces that extend your home's functionality. These versatile structures can serve as home offices, studios, gyms, or simply peaceful retreats in your garden."}
        </p>
        <div className="mb-5 md:mb-6 flex justify-center">
          <ServiceCTA />
        </div>
        {isDecking && !isCompositeDecking && !isWoodenDecking && !isTimberDecking && (
          <div className="box-border caret-transparent mt-5">
            <h3 className="text-white text-lg font-bold box-border caret-transparent leading-[25.2px] mb-3 md:text-xl md:leading-[28px]">
              Types of Decking We Install:
            </h3>
            <ul
              role="list"
              className="box-border caret-transparent mt-[15px] mb-2.5 pl-5 md:mt-[20px]"
            >
              <li className="text-gray-200 box-border caret-transparent mb-3">
                <strong><a href="/service/wooden-decking-irvine" className="text-[#15803d] hover:underline">Wooden Decking:</a></strong> Traditional and natural, wooden decking provides warmth and beauty. We use high-quality timber that can be customized to match your property's style.
              </li>
              <li className="text-gray-200 box-border caret-transparent mb-3">
                <strong><a href="/service/composite-decking-irvine" className="text-[#15803d] hover:underline">Composite Decking:</a></strong> Low-maintenance and durable, composite decking combines the look of wood with enhanced weather resistance and minimal upkeep requirements.
              </li>
            </ul>
          </div>
        )}
        {isFencing && !isWoodFence && !isCompositeFence && !isChainlinkFence && !isNyloforFence && !isConcreteFence && (
          <div className="box-border caret-transparent mt-5">
            <h3 className="text-white text-lg font-bold box-border caret-transparent leading-[25.2px] mb-3 md:text-xl md:leading-[28px]">
              Types of Fencing We Install:
            </h3>
            <ul
              role="list"
              className="box-border caret-transparent mt-[15px] mb-2.5 pl-5 md:mt-[20px]"
            >
              <li className="text-gray-200 box-border caret-transparent mb-3 flex items-start gap-3">
                <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>
                  <strong><a href="/service/wooden-fencing-irvine" className="text-[#15803d] hover:underline">Wooden Fencing:</a></strong> Traditional and versatile, wooden fencing offers natural beauty and can be customized to match your property's style.
                </span>
              </li>
              <li className="text-gray-200 box-border caret-transparent mb-3 flex items-start gap-3">
                <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>
                  <strong><a href="/service/composite-fencing-irvine" className="text-[#15803d] hover:underline">Composite Fencing:</a></strong> Low-maintenance and durable, composite fencing combines the look of wood with enhanced weather resistance.
                </span>
              </li>
              <li className="text-gray-200 box-border caret-transparent mb-3 flex items-start gap-3">
                <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>
                  <strong><a href="/service/chainlink-fencing-irvine" className="text-[#15803d] hover:underline">Chainlink Fencing:</a></strong> Cost-effective and practical, chainlink fencing provides security and visibility while maintaining boundaries.
                </span>
              </li>
              <li className="text-gray-200 box-border caret-transparent mb-3 flex items-start gap-3">
                <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>
                  <strong><a href="/service/nylofor-fencing-irvine" className="text-[#15803d] hover:underline">Nylofor Fencing:</a></strong> Modern and secure, nylofor fencing offers excellent privacy and weather resistance with a contemporary appearance.
                </span>
              </li>
              <li className="text-gray-200 box-border caret-transparent mb-3 flex items-start gap-3">
                <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>
                  <strong><a href="/service/concrete-fencing-irvine" className="text-[#15803d] hover:underline">Concrete Fencing:</a></strong> Maximum durability and security, concrete fencing provides long-lasting protection with minimal maintenance.
                </span>
              </li>
            </ul>
          </div>
        )}
      </div>
      <div className="box-border caret-transparent">
        <h2 className="text-white text-[22px] font-bold box-border caret-transparent leading-[30.8px] mb-2.5 md:text-[34px] md:leading-[40.8px] md:mb-[30px]">
          Why choose our {isDecking ? "decking" : isFencing ? "fencing" : isFenceRepairs ? "fence repair" : isGates ? "gate" : isSheds ? "shed" : isGardenRooms ? "garden room" : ""} services?
        </h2>
        <p className="text-gray-200 box-border caret-transparent mb-2.5">
          {isDecking
            ? "Our decking installations combine top-quality timber materials and expert craftsmanship, ensuring durability and style for your outdoor space."
            : isFencing
            ? "Our fencing installations combine top-quality materials and expert craftsmanship, ensuring durability and style for your property's protection."
            : isFenceRepairs
            ? "Our fence repair services ensure your fencing is restored to its best condition, maintaining security and appearance for your property."
            : isGates
            ? "Our gate installations combine quality materials and expert craftsmanship, ensuring security and aesthetic appeal for your property."
            : isSheds
            ? "Our shed installations combine quality materials and expert craftsmanship, providing practical and attractive storage solutions."
            : isGardenRooms
            ? "Our garden room installations combine quality materials and expert craftsmanship, creating versatile and comfortable additional living spaces."
            : "Our installations combine top-quality materials and expert craftsmanship, ensuring durability and style."}
        </p>
        <ul
          role="list"
          className="box-border caret-transparent mt-[15px] mb-2.5 pl-5 md:mt-[30px]"
        >
          <li className="text-gray-200 box-border caret-transparent mb-5 flex items-start gap-3">
            <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>High-quality materials for maximum durability and weather resistance.</span>
          </li>
          <li className="text-gray-200 box-border caret-transparent mb-5 flex items-start gap-3">
            <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Fully qualified and experienced team for reliable craftsmanship.</span>
          </li>
          <li className="text-gray-200 box-border caret-transparent mb-5 flex items-start gap-3">
            <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>
              {isDecking
                ? "Various decking styles and finishes available to match your preferences."
                : isFencing
                ? "Wide range of fencing types available to suit your needs."
                : isFenceRepairs
                ? "Expert repair services for all types of fencing damage."
                : isGates
                ? "Various gate styles and designs available to match your property."
                : isSheds
                ? "Custom designs available to match your requirements and space."
                : isGardenRooms
                ? "Versatile designs to suit various uses and preferences."
                : "Various styles available to suit your needs."}
            </span>
          </li>
          <li className="text-gray-200 box-border caret-transparent mb-5 flex items-start gap-3">
            <svg className="w-5 h-5 text-[#16a34a] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Professional installation with attention to detail and quality.</span>
          </li>
        </ul>
      </div>
      <div className="box-border caret-transparent">
        <h2 className="text-white text-[22px] font-bold box-border caret-transparent leading-[30.8px] mb-2.5 md:text-[34px] md:leading-[40.8px] md:mb-[30px]">
          {isDecking ? "Our installation process" : "Our installation process"}
        </h2>
        <div className="flex flex-col gap-4 md:gap-6 mt-[30px]">
          {/* Step 1 */}
          <div className="rounded-lg overflow-hidden border border-gray-700">
            <div className="bg-[#15803d] px-6 py-3">
              <span className="text-white text-sm font-bold uppercase">STEP 1</span>
            </div>
            <div className="bg-gray-800 px-6 py-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <svg className="w-12 h-12 text-[#16a34a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-white text-xl font-bold mb-2">CONTACT US</h3>
                  <p className="text-gray-200 text-base">
                    Give us a call at the number below. We'll answer your questions and get you scheduled.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="rounded-lg overflow-hidden border border-gray-700">
            <div className="bg-[#15803d] px-6 py-3">
              <span className="text-white text-sm font-bold uppercase">STEP 2</span>
            </div>
            <div className="bg-gray-800 px-6 py-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <svg className="w-12 h-12 text-[#16a34a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-white text-xl font-bold mb-2">GET YOUR ESTIMATE</h3>
                  <p className="text-gray-200 text-base">
                    {isDecking 
                      ? "We'll come to your home to provide a clear, detailed decking quote."
                      : "We'll come to your home to provide a clear, detailed fencing quote."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="rounded-lg overflow-hidden border border-gray-700">
            <div className="bg-[#15803d] px-6 py-3">
              <span className="text-white text-sm font-bold uppercase">STEP 3</span>
            </div>
            <div className="bg-gray-800 px-6 py-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <svg className="w-12 h-12 text-[#16a34a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-white text-xl font-bold mb-2">INSTALLATION COMPLETE</h3>
                  <p className="text-gray-200 text-base">
                    {isDecking
                      ? "Expert installation using top-tier materials, completed on time to your satisfaction."
                      : "Expert installation using top-tier materials, completed on time to your satisfaction."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
