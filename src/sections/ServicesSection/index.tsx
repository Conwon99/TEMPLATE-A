import { ServiceCard } from "@/sections/ServicesSection/components/ServiceCard";

export const ServicesSection = () => {
  return (
    <section id="services" className="box-border caret-transparent pt-[70px] md:pt-[140px]">
      <div className="box-border caret-transparent max-w-[1200px] mx-auto px-[15px] md:px-[30px] before:accent-auto before:caret-transparent before:text-neutral-600 before:table before:text-lg before:not-italic before:normal-nums before:font-medium before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-[27px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-manrope after:accent-auto after:caret-transparent after:clear-both after:text-neutral-600 after:table after:text-lg after:not-italic after:normal-nums after:font-medium after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-[27px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-manrope">
        <div className="box-border caret-transparent text-center mb-[30px] md:mb-[50px]">
          <h2 className="text-white text-3xl font-bold box-border caret-transparent leading-[38px] sm:text-4xl sm:leading-[43.2px] md:text-[56px] md:leading-[67.2px]">
            Our Services
          </h2>
          <p className="text-gray-200 max-w-3xl mx-auto mt-4">
            Reliable outdoor improvements across Perthshire, Dundee and nearby areas.
          </p>
        </div>
        <div className="box-border caret-transparent gap-x-[30px] grid auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto] gap-y-[30px] md:grid-cols-[1fr_1fr_1fr]">
          <ServiceCard href="/contact" iconUrl="https://c.animaapp.com/mhqqhnhjBr0jWt/assets/670f922acd8bf79374aa2c10_service-01.svg" iconAlt="Fencing service icon" title="Fencing Installation & Replacement" description="New fencing, wooden fencing, panel replacement and tired fence upgrades completed neatly across Perth, Dundee and surrounding areas." />
          <ServiceCard href="/contact" iconUrl="https://c.animaapp.com/mial13ktyN5Jkh/assets/670f922a6c5c1d8102612221_service-02.svg" iconAlt="Fence repairs service icon" title="Fence Repairs & Disposal" description="Repairs, replacement sections, old fence removal and disposal handled with tidy workmanship and practical advice." />
          <ServiceCard href="/contact" iconUrl="https://c.animaapp.com/mial13ktyN5Jkh/assets/670f922a0e27a271e441091e_service-03.svg" iconAlt="Tree care and hedge removal service icon" title="Tree Care & Hedge Removal" description="Tree care, hedge removal, garden clearances and tidy-ups to help reclaim outdoor spaces and get gardens ready for the season." />
          <ServiceCard href="/contact" iconUrl="https://c.animaapp.com/mial13ktyN5Jkh/assets/670f922a0e27a271e441091e_service-03.svg" iconAlt="Landscaping service icon" title="Landscaping & Garden Makeovers" description="Garden transformations including turfing, patios, gravel areas and outdoor improvements planned around your space." />
          <ServiceCard href="/contact" iconUrl="https://c.animaapp.com/mial13ktyN5Jkh/assets/670f922ca00205c2937593ea_service-04.svg" iconAlt="Roof cleaning service icon" title="Roof Cleaning & De-Mossing" description="Hand-cleaned roofs, full de-mossing, gutter clearing and roof treatments to help protect your property and improve kerb appeal." />
          <ServiceCard href="/contact" iconUrl="https://c.animaapp.com/mhqqhnhjBr0jWt/assets/670f922acd8bf79374aa2c10_service-01.svg" iconAlt="Free quote service icon" title="Free Quotes" description="Message or call Cutting Edge to discuss fencing, garden, landscaping or roof cleaning work and arrange a free quote." />
        </div>
      </div>
    </section>
  );
};
