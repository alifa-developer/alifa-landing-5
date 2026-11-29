import { safeJsonLd } from "@/utils/SafeHtml";
import React from 'react'
import Hero from './components/hero/Hero'
import VideoSectionMobile from './components/hero/VideoSectionMobile'
import TrustBadges from './components/TrustBadges/TrustBadges'
import { LandingPageResponse, SEO } from './types'
import { get } from '@/api/ApiClient'
import OurServices from './components/ourServices/OurServices'
import SuccessStories from './components/SuccessStories/SuccessStories'
import OurProcess from './components/ourProcess/OurProcess'
import LocationSection from '@/components/layout/LocationSection'
import ExpertTeam from './components/expertTeam/ExpertTeam'
import TrustedContent from './components/hero/TrustedContent'
import { Metadata } from "next";
import config from '@/types/Config'
import FAQSection from './components/faq/FAQSection'

// SEO stays per-domain (clone endpoint): each landing site has its own title, canonical and index flag.
const seoUri = `/api/v1/content/landing-page-seo/clone?domain=${config.domain}`;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await get<SEO>(seoUri);
  // No SEO saved for this domain: show the main landing page's title and description (page stays noindex).
  const main = seo?.title ? null : await get<SEO>("/api/v1/content/landing-page-seo");
  const title = seo?.title || (main?.title ? `${main.title} | Alifa Education Services` : "Alifa Education Services");
  const description = seo?.description || main?.description || "";

  return {
    title,
    description,
    alternates: {
      canonical: seo?.canonical||"",
    },
    robots: seo?.indexable ? "index, follow" : "noindex, nofollow",
    openGraph: {
      title,
      description,
      url: seo?.canonical||"",
    },
  };
}

const Page = async () => {
  const [seo, data] = await Promise.all([
    get<SEO>(seoUri),
    get<LandingPageResponse>("/api/v1/content/landing-page"),
  ]);

  return (
    <>
      {seo?.schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd(seo?.schema),
          }}
        />
      )}
      <Hero
        hero={data?.hero || {}}
        chinaSchoolGuideUrl={data?.links?.chinaSchoolGuideUrl}
        url={data?.links?.whoWeAreYoutube}
      />
      <VideoSectionMobile url={data?.links?.whoWeAreYoutube} />
      <TrustedContent />
      <TrustBadges trustBadges={data?.trustBadges || []} />
      <OurServices />
      <SuccessStories successStories={data?.successStories} />
      <OurProcess />
      <ExpertTeam experts={data?.experts || []} />
      <LocationSection />
      <FAQSection />
    </>
  );
};

export default Page;
