"use client";

import dynamic from "next/dynamic";

// Next 15+ forbids `ssr: false` in Server Components. This client-side wrapper
// keeps the pre-upgrade behaviour (client-only render, no SSR) for FAQClient.
const FAQClient = dynamic(() => import("./FAQClient"), {
  ssr: false,
  loading: () => null,
});

export default FAQClient;
