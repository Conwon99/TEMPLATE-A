
import { ServiceCard } from "@/sections/ServicesSection/components/ServiceCard";

export const ServicesSection = () => {
  return (
    <section id="services" className="box-border caret-transparent pt-[70px] md:pt-[140px]">
      <div className="box-border caret-transparent max-w-[1200px] mx-auto px-[15px] md:px-[30px] before:accent-auto before:caret-transparent before:text-neutral-600 before:table before:text-lg before:not-italic before:normal-nums before:font-medium before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-[27px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-manrope after:accent-auto after:caret-transparent after:clear-both after:text-neutral-600 after:table after:text-lg after:not-italic after:normal-nums after:font-medium after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-[27px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-manrope">
        <div className="box-border caret-transparent text-center mb-[30px] md:mb-[50px]">
          <h2 className="text-white text-3xl font-bold box-border caret-transparent leading-[38px] sm:text-4xl sm:leading-[43.2px] md:text-[56px] md:leading-[67.2px]">
            Our Services
          </h2>
        </div>
        <div className="box-border caret-transparent gap-x-[30px] grid auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto] gap-y-[30px] md:grid-cols-[1fr_1fr_1fr]">
          <ServiceCard
            href="/contact"
            iconUrl="https://c.animaapp.com/mhqqhnhjBr0jWt/assets/670f922acd8bf79374aa2c10_service-01.svg"
            iconAlt="Domestic and commercial electrical service icon"
            title="Domestic & Commercial Electrical Work"
            description="Reliable electrical services for homes and businesses across Ayrshire and Glasgow. Professional workmanship for installations, upgrades, repairs, and ongoing maintenance."
          />
          <ServiceCard
            href="/contact"
            iconUrl="https://c.animaapp.com/mial13ktyN5Jkh/assets/670f922a6c5c1d8102612221_service-02.svg"
            iconAlt="Rewire service icon"
            title="Full & Partial Rewires"
            description="From renovation projects to complete rewires, Elite Electrical delivers safe, tidy, and efficient rewiring work tailored to your property and requirements."
          />
          <ServiceCard
            href="/contact"
            iconUrl="https://c.animaapp.com/mial13ktyN5Jkh/assets/670f922a6c5c1d8102612221_service-02.svg"
            iconAlt="Consumer unit upgrade service icon"
            title="Consumer Unit Upgrades"
            description="Safe and compliant fuse board and consumer unit upgrades completed to a high standard, helping protect your property and keep your electrics up to date."
          />
          <ServiceCard
            href="/contact"
            iconUrl="https://c.animaapp.com/mial13ktyN5Jkh/assets/670f922a0e27a271e441091e_service-03.svg"
            iconAlt="Fault finding service icon"
            title="Fault Finding & Repairs"
            description="Fast diagnosis and effective repairs for electrical faults, damaged circuits, and problem installations. Ideal for urgent issues and ongoing maintenance work."
          />
          <ServiceCard
            href="/contact"
            iconUrl="https://c.animaapp.com/mial13ktyN5Jkh/assets/670f922a0e27a271e441091e_service-03.svg"
            iconAlt="Lighting and power service icon"
            title="Lighting, Sockets & Power"
            description="Indoor and outdoor lighting, sockets, switches, and power upgrades completed with care to improve safety, convenience, and the look of your space."
          />
          <ServiceCard
            href="/contact"
            iconUrl="https://c.animaapp.com/mial13ktyN5Jkh/assets/670f922ca00205c2937593ea_service-04.svg"
            iconAlt="EV charger and safety service icon"
            title="EV Chargers & Safety Certification"
            description="EV charge point fitting, EICRs, compliance testing, and electrical safety checks for property owners who want trusted, professional electrical support."
          />
        </div>
      </div>
    </section>
  );
};
