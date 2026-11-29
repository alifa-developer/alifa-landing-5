import { MapComponent } from "@/components/layout/MapComponent";
import Image from "next/image";
import React from "react";
import { AboutUsIcons } from "../../app/about/components/AboutUsIcons";
import { ALIFA_CONTACT } from "@/data/alifa-contact";

type SocialMediaItem = {
  type: string;
  onClick: () => void;
  src: string;
  alt: string;
};

const LocationSection = () => {
  return (
    <div className="flex flex-col lg:w-full lg:h-[700px]  items-center max-md:bg-white md:relative">
      <div className="text-grey-1 flex w-full flex-col md:absolute bg-white md:rounded-xl z-10  md:items-start gap-3 px-3 py-6 lg:gap-6 lg:p-12 md:w-[320px] lg:w-[400px] xl:w-[540px] md:top-4 md:left-8 lg:top-[86px] 3xl:left-[300px]">
        <h2 className="font-medium text-heading-3-mb md:text-heading-3-tb 2xl:text-heading-3 text-left">
          LET&apos;S GET IN TOUCH!
        </h2>
        <div className="flex flex-col gap-2 xl:gap-4 font-medium ">
          <div className="flex items-start gap-2">
            <Image
              src="/about/Location.svg"
              height={24}
              width={24}
              alt="location"
              className="md:mt-2 w-6 h-6"
            />
            <p className="font-normal 2xl:font-medium text-body-default-mb md:text-body-default-tb 2xl:text-heading-3">
              {ALIFA_CONTACT.address}
            </p>
          </div>
          <div className="flex items-start gap-2">
            <Image
              src="/about/Mail.svg"
              height={20}
              width={20}
              alt="mail"
              className="mt-1"
            />
            <p className={`flex flex-col gap-2 font-normal 2xl:font-medium text-body-default-mb md:text-body-default-tb 2xl:text-heading-3`}>
              <span>
                Admissions
                <br />
                <a href={`mailto:${ALIFA_CONTACT.admissionsEmail}`}>
                  {ALIFA_CONTACT.admissionsEmail}
                </a>
              </span>
              <span>
                Schools and business partners
                <br />
                <a href={`mailto:${ALIFA_CONTACT.businessEmail}`}>
                  {ALIFA_CONTACT.businessEmail}
                </a>
              </span>
            </p>
          </div>
          {/* <div className="flex items-start gap-2">
            <Image
              src="/about/Call.svg"
              height={20}
              width={20}
              alt="call"
              className="mt-1"
            />
            <p className={`flex flex-col gap-2 font-normal 2xl:font-medium text-body-default-mb md:text-body-default-tb 2xl:text-heading-3`}>
              <span>
                WhatsApp
                <br />
                <a href={ALIFA_CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  {ALIFA_CONTACT.whatsapp}
                </a>
              </span>
              <span>
                WeChat ID
                <br />
                {ALIFA_CONTACT.wechatId}
              </span>
            </p>
          </div> */}
        </div>
        <div className="flex flex-col  max-md:items-center gap-2 xl:gap-5">
          <span className="font-normal 2xl:font-medium text-body-default-mb md:text-body-default-tb 2xl:text-body-big">
            Contact us on Messenger(s):
          </span>

          <AboutUsIcons />
        </div>
      </div>
      <MapComponent />
    </div>
  );
};

export default LocationSection;
