"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ } from "./types";
import "./faq.css";
import { stripUnsafeHtml } from "@/utils/SafeHtml";

interface Props {
  faqs: FAQ[];
}

export default function FAQClient({ faqs }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  return (
    <section className="max-w-[1920px] mx-auto px-6 md:px-[50px] py-8 lg:px-6 xl:px-20 3xl:px-2xl md:py-[50px] lg:py-20">
      <h2 className="text-left text-heading-1-mb md:text-heading-1-tb lg:text-heading-1 font-medium text-black mb-6 md:mb-4 lg:mb-10">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={faq.id}
            className="border rounded-xl shadow-sm bg-white p-6 lg:p-8 flex flex-col gap-4"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center gap-4 text-left"
            >
              <h3 className="font-medium text-heading-caps-mb md:text-heading-3-tb lg:text-heading-3 text-grey-1">
                {faq.question}
              </h3>

              <div
                className={`
                    w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-full transition-all duration-300
                    ${openIndex === index ? "bg-[#442015]" : "bg-[#F3F3F3]"}
                  `}
              >
                <ChevronDown
                  className={`
                    w-4 h-4 transition-transform duration-300
                    ${
                      openIndex === index
                        ? "rotate-180 text-white"
                        : "rotate-0 text-gray-500"
                    }
                  `}
                />
              </div>
            </button>

            {openIndex === index && (
              <div
                className="faq-content lg:max-w-[80%] text-grey-1 text-body-big-mb md:text-body-big-tb lg:text-body-big leading-relaxed"
                dangerouslySetInnerHTML={{ __html: stripUnsafeHtml(faq.answer) }}
              ></div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
