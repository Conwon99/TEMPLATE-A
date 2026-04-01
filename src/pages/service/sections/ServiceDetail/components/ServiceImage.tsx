interface ServiceImageProps {
  slug?: string;
}

export const ServiceImage = ({ slug }: ServiceImageProps = {}) => {
  const getImageSrc = () => {
    // Landscaping images
    if (slug === "landscaping" || slug === "landscaping-patios" || slug === "garden-transformations") return "/projects/fb-project-3.webp";
    // Building images
    if (slug === "new-builds" || slug === "extensions" || slug === "bricklaying" || slug === "blockwork") return "/projects/fb-project-1.webp";
    if (slug === "stone-walls") return "/projects/fb-project-5.webp";
    if (slug === "insurance-work") return "/projects/fb-project-2.webp";
    // Default to a building/landscaping image
    return "/projects/fb-project-1.webp";
  };

  const getImageAlt = () => {
    if (slug === "landscaping" || slug === "landscaping-patios") return "Professional landscaping and patio installation by Brickland Builders & Landscapers Ltd in Johnstone";
    if (slug === "new-builds" || slug === "extensions") return "Professional new build and extension construction by Brickland Builders & Landscapers Ltd in Johnstone";
    if (slug === "bricklaying" || slug === "blockwork") return "Professional bricklaying and blockwork by Brickland Builders & Landscapers Ltd in Johnstone";
    if (slug === "stone-walls") return "Professional stone wall work by Brickland Builders & Landscapers Ltd in Johnstone";
    if (slug === "garden-transformations") return "Professional garden transformation by Brickland Builders & Landscapers Ltd in Johnstone";
    if (slug === "insurance-work") return "Professional insurance work by Brickland Builders & Landscapers Ltd in Johnstone";
    return "Professional building and landscaping service provided by Brickland Builders & Landscapers Ltd in Johnstone";
  };

  return (
    <div className="relative box-border caret-transparent overflow-hidden mb-5 rounded-[20px] md:mb-[50px]">
      {/* 30+ Years Experience Banner - Top */}
      <div className="absolute top-4 left-4 md:top-6 md:left-6 z-20">
        <div className="backdrop-blur-[21px] bg-[linear-gradient(45deg,rgba(255,255,255,0),rgba(255,255,255,0.33))] box-border caret-transparent gap-x-4 flex blur-0 flex-col items-center justify-center gap-y-2 border p-4 rounded-lg border-solid border-white/20 md:p-5 md:gap-y-3 md:min-w-[140px]">
          <div className="text-white text-[28px] font-bold box-border caret-transparent leading-[34px] md:text-[48px] md:leading-[56px]">
            30+
          </div>
          <div className="text-white text-sm box-border caret-transparent leading-6 md:text-lg md:leading-7">
            Years Experience
          </div>
        </div>
      </div>
      <img
        src={getImageSrc()}
        alt={getImageAlt()}
        className="box-border caret-transparent inline-block h-full max-w-full w-full"
      />
    </div>
  );
};
