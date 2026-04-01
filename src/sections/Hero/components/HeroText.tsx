import { useState, useEffect } from "react";
import { CANONICAL_PHONE_TEL, TRACKING_PHONE_TEL } from "@/utils/phoneTracking";
import { trackPhone } from "@/utils/analytics";

export const HeroText = () => {
  return (
    <>
      <h1 className="text-white text-[38px] font-bold box-border caret-transparent leading-[49.4px] mb-5 md:text-[68px] md:leading-[88.4px]">
        Reliable Electricians Across Ayrshire & Glasgow
      </h1>
      <p className="text-slate-200 box-border caret-transparent max-w-full mx-auto md:max-w-[70%] mb-6 md:mb-8">
        Elite Electrical delivers trusted domestic and commercial electrical work, from rewires and consumer unit upgrades to fault finding, lighting, EV chargers, and safety certification. Professional service, clear communication, and quality workmanship every time.
      </p>
    </>
  );
};

export const HeroButtons = () => {
  const [telHref, setTelHref] = useState(`tel:${CANONICAL_PHONE_TEL}`);

  useEffect(() => {
    // Replace with tracking number after component mounts (client-side only)
    setTelHref(`tel:${TRACKING_PHONE_TEL}`);
  }, []);

  const handlePhoneClick = () => {
    trackPhone("hero");
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
        <span className="text-white">Tap to call Us</span>
      </a>
      <a
        href="/contact"
        className="inline-flex items-center gap-x-4 text-white bg-[#15803d] hover:bg-[#16a34a] px-8 py-4 md:px-10 md:py-5 rounded-[100px] font-semibold transition-colors duration-300 text-lg md:text-xl lg:text-2xl"
      >
        <svg
          className="h-6 w-6 md:h-7 md:w-7 lg:h-8 lg:w-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
        <span className="text-white">Message us</span>
      </a>
    </div>
  );
};

