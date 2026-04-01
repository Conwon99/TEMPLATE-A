import { Badge } from "@/components/Badge";

export const ExperienceImage = () => {
  return (
    <div className="relative self-start box-border caret-transparent overflow-hidden rounded-[20px] w-full">
      <div className="relative w-full">
        <img
          src="/about_elite_electrical.jpg"
          alt="Elite Electrical van and service collage showing electrical work across Ayrshire and Glasgow"
          className="box-border caret-transparent inline-block max-w-full w-full h-auto object-contain rounded-[20px]"
        />
        <div 
          className="absolute inset-0 pointer-events-none rounded-[20px]"
          style={{ 
            background: '#323232',
            mixBlendMode: 'multiply',
            opacity: 0.4
          }}
        ></div>
      </div>
      <Badge />
    </div>
  );
};
