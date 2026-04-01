import { RatingDisplay } from "@/sections/ExperienceSection/components/RatingDisplay";

export const ExperienceContent = () => {
  return (
    <div className="box-border caret-transparent gap-x-[30px] flex flex-col justify-between gap-y-[30px] md:gap-x-[50px] md:gap-y-[50px]">
      <div className="box-border caret-transparent">
        <h2 className="text-white text-3xl font-bold box-border caret-transparent leading-[38px] mb-2.5 sm:text-4xl sm:leading-[43.2px] md:text-[56px] md:leading-[67.2px]">
          Need a Reliable Electrician?
        </h2>
        <p className="text-gray-200 text-sm sm:text-base box-border caret-transparent mt-2.5 mb-5 md:mt-5 md:mb-5 leading-relaxed">
          Elite Electrical provides dependable electrical services across Ayrshire, Glasgow, and surrounding areas. From small repairs to full rewires, every job is completed with care, precision, and a commitment to getting it right the first time.
        </p>
        <div className="box-border caret-transparent mb-5 md:mb-[50px]">
          <ul className="text-white text-sm sm:text-base md:text-lg box-border caret-transparent list-none pl-0 space-y-2 md:space-y-3">
            <li className="flex items-center gap-3">
              <div className="flex items-center justify-center w-6 h-6 md:w-7 md:h-7 rounded-full bg-[#16a34a] flex-shrink-0">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-white font-medium">Domestic & Commercial Electrical Work</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="flex items-center justify-center w-6 h-6 md:w-7 md:h-7 rounded-full bg-[#16a34a] flex-shrink-0">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-white font-medium">Full & Partial Rewires</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="flex items-center justify-center w-6 h-6 md:w-7 md:h-7 rounded-full bg-[#16a34a] flex-shrink-0">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-white font-medium">Consumer Unit Upgrades</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="flex items-center justify-center w-6 h-6 md:w-7 md:h-7 rounded-full bg-[#16a34a] flex-shrink-0">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-white font-medium">Fault Finding & Repairs</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="flex items-center justify-center w-6 h-6 md:w-7 md:h-7 rounded-full bg-[#16a34a] flex-shrink-0">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-white font-medium">Lighting, Sockets & Power</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="flex items-center justify-center w-6 h-6 md:w-7 md:h-7 rounded-full bg-[#16a34a] flex-shrink-0">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-white font-medium">EV Chargers & Safety Checks</span>
            </li>
          </ul>
        </div>
        <a
          href="/about"
          className="text-white text-sm bg-[#15803d] box-border caret-transparent inline-block leading-[19.6px] text-center border border-[#15803d] px-5 py-2 rounded-[50px] border-solid md:text-lg md:leading-[25.2px] md:px-[30px] md:py-3 hover:bg-[#16a34a] hover:decoration-transparent transition-colors duration-300"
        >
          More about us
        </a>
      </div>
      <div className="box-border caret-transparent mt-8 md:mt-10">
        <RatingDisplay />
      </div>
    </div>
  );
};
