"use client";

import Link from "next/link";

const AboutFooter = () => {
  const tidyCalUrl = `https://tidycal.com/publisher`;

  const itemsCSS =
    "text-grey-2 font-normal text-body-default-mb md:text-body-default-tb lg:text-body-default text-left transition-all duration-200 ease-in-out hover:text-orange active:text-orange-2";

  return (
    <div className="flex flex-col gap-[30.5px] md:gap-[21px] lg:gap-[54.5px]">
      <p className="text-body-default-sub-mb md:text-body-default-sub-tb lg:text-body-default-sub font-medium text-grey-1">
        About
      </p>
      <section>
        <div className="flex flex-col gap-[29px] md:gap-4 lg:gap-[29px]">
          <Link href="https://alifaedtech.com/about" className={itemsCSS}>
            About Us
          </Link>
          <Link href="https://alifaedtech.com/cities" className={itemsCSS}>
            All Cities
          </Link>
          <Link href="https://alifaedtech.com/schools" className={itemsCSS}>
            All Schools
          </Link>
          {/* <Link href="/vocational-schools" className={itemsCSS}>
            Vocational Schools
          </Link> */}
           <Link
            href={tidyCalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={itemsCSS}
          >
            Book Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutFooter;
