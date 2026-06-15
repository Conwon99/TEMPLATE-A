import { FAQItem } from "@/sections/FAQSection/components/FAQItem";

const faqData = [
  { question: "Do you offer free quotes?", answer: "Yes. Contact Cutting Edge by phone or message with details of your fencing, tree care, landscaping, garden tidy-up or roof cleaning enquiry and we can discuss a free quote." },
  { question: "What areas do you cover?", answer: "Cutting Edge serves Perth, Dundee, Perthshire, Tayport, Monifieth, Monikie and surrounding areas. If you are nearby, get in touch and we can confirm availability." },
  { question: "Can you replace old fencing and dispose of waste?", answer: "Yes. The work shown in the Facebook scrape includes replacing old panel fencing, building new fencing and disposing of old fence materials as part of the job." },
  { question: "Do you handle garden and landscaping work?", answer: "Yes. Cutting Edge handles garden transformations including hedge removal, turfing, patios, gravel areas, garden tidy-ups and outdoor improvements." },
  { question: "Do you provide roof cleaning and de-mossing?", answer: "Yes. Services evidenced in the scrape include hand-cleaned roofs, full de-mossing, gutter clearing and roof treatments." },
];

export const FAQSection = () => {
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqData.map((faq) => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <section className="bg-transparent box-border caret-transparent pt-[70px] pb-[100px] md:pt-[100px]">
        <div className="box-border caret-transparent max-w-[1200px] mx-auto px-[15px] md:px-[30px] before:accent-auto before:caret-transparent before:text-neutral-600 before:table before:text-lg before:not-italic before:normal-nums before:font-medium before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-[27px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-manrope after:accent-auto after:caret-transparent after:clear-both after:text-neutral-600 after:table after:text-lg after:not-italic after:normal-nums after:font-medium after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-[27px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-manrope">
          <div className="box-border caret-transparent gap-x-8 grid auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto] gap-y-5 md:gap-x-24 md:grid-cols-[minmax(200px,0.25fr)_1fr] md:gap-y-20 lg:gap-x-32">
            <h2 className="text-white text-3xl font-bold box-border caret-transparent leading-[38px] mb-2.5 sm:text-4xl sm:leading-[43.2px] md:text-[56px] md:leading-[67.2px] md:pr-8 lg:pr-12">Frequently Asked Questions</h2>
            <div className="items-start box-border caret-transparent gap-x-[30px] flex flex-col justify-start gap-y-[30px]">{faqData.map((faq, index) => (<FAQItem key={index} question={faq.question} answer={faq.answer} />))}</div>
          </div>
        </div>
      </section>
    </>
  );
};
