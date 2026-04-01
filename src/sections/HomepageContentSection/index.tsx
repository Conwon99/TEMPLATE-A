import { useState } from "react";

export const HomepageContentSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="box-border caret-transparent pt-[50px] pb-0 md:pt-[70px] md:pb-0 bg-transparent">
      <div className="box-border caret-transparent max-w-[1200px] mx-auto px-[15px] md:px-[30px]">
        
        {/* Accordion Button - Always Visible */}
        <div className="box-border caret-transparent text-center mb-2">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-300 hover:text-white box-border caret-transparent inline-flex items-center justify-center gap-2 text-center px-4 py-2 rounded text-sm md:text-base transition-colors hover:decoration-transparent"
            aria-expanded={isOpen}
            aria-controls="homepage-content-accordion"
          >
            <span>{isOpen ? "Hide" : "View"} All Services & Information</span>
            <svg
              className={`box-border caret-transparent h-4 w-4 transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>

        {/* Accordion Content - All content in HTML source for SEO */}
        <div
          id="homepage-content-accordion"
          className={`box-border caret-transparent transition-all duration-300 ${
            isOpen 
              ? "max-h-[99999px] opacity-100 overflow-visible" 
              : "max-h-0 opacity-0 overflow-hidden"
          }`}
          style={{
            // Content always in DOM for SEO - only visually hidden when closed
            display: "block",
          }}
        >
          <div className="box-border caret-transparent">

            {/* Electrical Services - Primary Category */}
            <div className="box-border caret-transparent mb-12 md:mb-16">
              <h2 className="text-white text-2xl font-bold box-border caret-transparent leading-[30px] mb-6 sm:text-3xl sm:leading-[38px] md:text-4xl md:leading-[43.2px]">
                Electrical Services
              </h2>
              <p className="text-gray-200 text-base sm:text-lg md:text-xl box-border caret-transparent leading-7 mb-8">
                Elite Electrical provides dependable electrical solutions for homes and businesses across Ayrshire, Glasgow, and surrounding areas. From repairs and upgrades to complete electrical installations, we deliver safe, tidy, and professional workmanship backed by clear communication and reliable service. <a href="/contact" className="text-[#16a34a] hover:underline font-medium">Contact us to discuss your electrical project</a>.
              </p>
            </div>

            {/* Rewires & Consumer Units */}
            <div className="box-border caret-transparent mb-12 md:mb-16">
              <h2 className="text-white text-2xl font-bold box-border caret-transparent leading-[30px] mb-6 sm:text-3xl sm:leading-[38px] md:text-4xl md:leading-[43.2px]">
                Rewires & Consumer Units
              </h2>
              <p className="text-gray-200 text-base sm:text-lg md:text-xl box-border caret-transparent leading-7 mb-6 md:mb-8">
                We carry out full and partial rewires, consumer unit upgrades, and major electrical improvements for domestic and commercial properties. Whether you are renovating, modernising, or making an older installation safer, we provide expert advice and quality workmanship throughout the job. <a href="/contact" className="text-[#16a34a] hover:underline font-medium">Get advice on rewires and upgrades</a>.
              </p>

              <h3 className="text-white text-xl font-bold box-border caret-transparent leading-[28px] mb-4 sm:text-2xl sm:leading-[32px]">
                Full & Partial Rewires
              </h3>
              <p className="text-gray-200 text-base sm:text-lg md:text-xl box-border caret-transparent leading-7 mb-6">
                If your property needs a full rewire or selected circuits upgraded, Elite Electrical delivers efficient, high-standard work designed around your requirements. We keep you informed throughout the process and make sure the finished installation is safe, practical, and built to last. <a href="/contact" className="text-[#16a34a] hover:underline font-medium">Ask about rewire work</a>.
              </p>

              <h3 className="text-white text-xl font-bold box-border caret-transparent leading-[28px] mb-4 sm:text-2xl sm:leading-[32px]">
                Consumer Unit Upgrades
              </h3>
              <p className="text-gray-200 text-base sm:text-lg md:text-xl box-border caret-transparent leading-7 mb-6">
                We install and upgrade consumer units and fuse boards to help keep your property protected, compliant, and ready for modern electrical demand. Every upgrade is completed with attention to safety, reliability, and neat workmanship. <a href="/contact" className="text-[#16a34a] hover:underline font-medium">Speak to us about a consumer unit upgrade</a>.
              </p>
            </div>

            {/* Lighting, Sockets & Power */}
            <div className="box-border caret-transparent mb-12 md:mb-16">
              <h2 className="text-white text-2xl font-bold box-border caret-transparent leading-[30px] mb-6 sm:text-3xl sm:leading-[38px] md:text-4xl md:leading-[43.2px]">
                Lighting, Sockets & Power
              </h2>
              <p className="text-gray-200 text-base sm:text-lg md:text-xl box-border caret-transparent leading-7 mb-6 md:mb-8">
                From new lighting layouts to extra sockets and power upgrades, we help homeowners and businesses improve convenience, safety, and functionality. We complete installations carefully and professionally, whether the work is indoors, outdoors, or part of a wider renovation. <a href="/contact" className="text-[#16a34a] hover:underline font-medium">Plan your lighting and power upgrades</a>.
              </p>

              <h3 className="text-white text-xl font-bold box-border caret-transparent leading-[28px] mb-4 sm:text-2xl sm:leading-[32px]">
                Indoor & Outdoor Lighting
              </h3>
              <p className="text-gray-200 text-base sm:text-lg md:text-xl box-border caret-transparent leading-7 mb-6">
                We install and upgrade indoor and outdoor lighting that looks great and works exactly as it should. Whether you want practical task lighting, exterior lighting, or updated fittings throughout your property, we can help. <a href="/contact" className="text-[#16a34a] hover:underline font-medium">Ask about lighting installations</a>.
              </p>
            </div>

            {/* Safety Checks & Compliance */}
            <div className="box-border caret-transparent mb-12 md:mb-16">
              <h2 className="text-white text-2xl font-bold box-border caret-transparent leading-[30px] mb-6 sm:text-3xl sm:leading-[38px] md:text-4xl md:leading-[43.2px]">
                Safety Checks & Compliance
              </h2>
              <p className="text-gray-200 text-base sm:text-lg md:text-xl box-border caret-transparent leading-7 mb-6 md:mb-8">
                Elite Electrical provides safety-focused electrical testing and certification for landlords, homeowners, and businesses. We help identify issues early, recommend practical solutions, and make sure installations meet modern expectations for safety and performance. <a href="/contact" className="text-[#16a34a] hover:underline font-medium">Book electrical testing or certification</a>.
              </p>

              <h3 className="text-white text-xl font-bold box-border caret-transparent leading-[28px] mb-4 sm:text-2xl sm:leading-[32px]">
                EICRs & Certification
              </h3>
              <p className="text-gray-200 text-base sm:text-lg md:text-xl box-border caret-transparent leading-7 mb-6">
                We carry out EICRs, safety inspections, and certification work with a professional approach and clear reporting. Whether you need compliance support for a property or peace of mind around your electrics, we are here to help. <a href="/contact" className="text-[#16a34a] hover:underline font-medium">Contact us about certification work</a>.
              </p>

              <h3 className="text-white text-xl font-bold box-border caret-transparent leading-[28px] mb-4 sm:text-2xl sm:leading-[32px]">
                EV Charge Points
              </h3>
              <p className="text-gray-200 text-base sm:text-lg md:text-xl box-border caret-transparent leading-7 mb-6">
                We install EV charge points for customers who want safe, practical charging at home or on-site. Elite Electrical delivers neat installation work and helpful advice so your property is ready for everyday electric vehicle charging. <a href="/contact" className="text-[#16a34a] hover:underline font-medium">Ask about EV charger installation</a>.
              </p>
            </div>

            {/* Emergency Electrician Support */}
            <div className="box-border caret-transparent mb-12 md:mb-16">
              <h2 className="text-white text-2xl font-bold box-border caret-transparent leading-[30px] mb-6 sm:text-3xl sm:leading-[38px] md:text-4xl md:leading-[43.2px]">
                Emergency Electrician Support
              </h2>
              <p className="text-gray-200 text-base sm:text-lg md:text-xl box-border caret-transparent leading-7 mb-6 md:mb-8">
                When electrical issues need urgent attention, Elite Electrical offers a fast, professional response to help get you safely back up and running. We troubleshoot problems quickly and carry out repairs with a focus on safety, communication, and reliability. <a href="/contact" className="text-[#16a34a] hover:underline font-medium">Get in touch for urgent electrical support</a>.
              </p>

              <h3 className="text-white text-xl font-bold box-border caret-transparent leading-[28px] mb-4 sm:text-2xl sm:leading-[32px]">
                Fault Finding
              </h3>
              <p className="text-gray-200 text-base sm:text-lg md:text-xl box-border caret-transparent leading-7 mb-6">
                If you have an unexplained fault, intermittent issue, or electrical installation that is not working properly, we carry out methodical fault finding to identify the cause and recommend the right fix. <a href="/contact" className="text-[#16a34a] hover:underline font-medium">Book electrical fault finding</a>.
              </p>

              <h3 className="text-white text-xl font-bold box-border caret-transparent leading-[28px] mb-4 sm:text-2xl sm:leading-[32px]">
                Emergency Call-Outs
              </h3>
              <p className="text-gray-200 text-base sm:text-lg md:text-xl box-border caret-transparent leading-7 mb-6">
                If you need urgent assistance, Elite Electrical can respond quickly to help make the situation safe and resolve the issue professionally. We understand how disruptive electrical faults can be and aim to provide dependable support when you need it most. <a href="/contact" className="text-[#16a34a] hover:underline font-medium">Request urgent help</a>.
              </p>
            </div>

            {/* Complete Electrical Solutions */}
            <div className="box-border caret-transparent mb-12 md:mb-16">
              <h2 className="text-white text-2xl font-bold box-border caret-transparent leading-[30px] mb-6 sm:text-3xl sm:leading-[38px] md:text-4xl md:leading-[43.2px]">
                Complete Electrical Solutions
              </h2>
              <p className="text-gray-200 text-base sm:text-lg md:text-xl box-border caret-transparent leading-7 mb-6 md:mb-8">
                Elite Electrical provides complete electrical support for homeowners, landlords, and businesses throughout Ayrshire and Greater Glasgow. From upgrades and installations to repairs, compliance work, and EV charging, we handle a wide range of electrical projects with a professional and reliable approach. <a href="/contact" className="text-[#16a34a] hover:underline font-medium">Contact us about your electrical requirements</a>.
              </p>

              <h3 className="text-white text-xl font-bold box-border caret-transparent leading-[28px] mb-4 sm:text-2xl sm:leading-[32px]">
                Reliable Service From Start to Finish
              </h3>
              <p className="text-gray-200 text-base sm:text-lg md:text-xl box-border caret-transparent leading-7 mb-6">
                Customers choose Elite Electrical for dependable workmanship, honest communication, and neat, professional results. Whether the job is large or small, we aim to deliver the same high standard every time. <a href="/contact" className="text-[#16a34a] hover:underline font-medium">Book a quote with Elite Electrical</a>.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
