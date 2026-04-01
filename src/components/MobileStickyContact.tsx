import { useState, useEffect } from "react";
import { CANONICAL_PHONE_TEL, TRACKING_PHONE_TEL } from "@/utils/phoneTracking";
import { trackPhone } from "@/utils/analytics";

export const MobileStickyContact = () => {
  const [telHref, setTelHref] = useState(`tel:${CANONICAL_PHONE_TEL}`);
  const [isContactPage, setIsContactPage] = useState(false);

  useEffect(() => {
    // Replace with tracking number after component mounts (client-side only)
    setTelHref(`tel:${TRACKING_PHONE_TEL}`);
    
    // Check if we're on the contact page
    if (typeof window !== "undefined") {
      setIsContactPage(window.location.pathname === "/contact" || window.location.pathname === "/contact.html");
    }
  }, []);

  const handlePhoneClick = () => {
    trackPhone("sticky-button");
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] md:hidden flex flex-col gap-3">
      {/* Message Button - Hidden on contact page */}
      {!isContactPage && (
        <a
          href="/contact"
          className="bg-[#15803d] text-white font-bold w-16 h-16 rounded-full hover:bg-[#16a34a] transition-all duration-300 flex items-center justify-center touch-manipulation"
          aria-label="Send message"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </a>
      )}
      {/* Call Button - Always visible */}
      <a
        href={telHref}
        onClick={handlePhoneClick}
        className="bg-[#15803d] text-white font-bold w-16 h-16 rounded-full hover:bg-[#16a34a] transition-all duration-300 flex items-center justify-center touch-manipulation"
        aria-label="Call now"
      >
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      </a>
    </div>
  );
};

