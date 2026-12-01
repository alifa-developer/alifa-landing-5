import {withSentryConfig} from "@sentry/nextjs";
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Vercel Hobby image-optimization quota runs out (HTTP 402, broken images): serve images as they are.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "alifa-development.s3.ap-southeast-1.amazonaws.com", pathname: "/**" },
      { protocol: "https", hostname: "lh3.googleusercontent.com", pathname: "/**" },
      { protocol: "https", hostname: "static.vecteezy.com", pathname: "/**" },
      { protocol: "https", hostname: "platform-lookaside.fbsbx.com", pathname: "/**" },
      { protocol: "https", hostname: "images.app.goo.gl", pathname: "/**" },
      { protocol: "https", hostname: "img.youtube.com", pathname: "/**" },
      { protocol: "https", hostname: "international-school-in-china-information-hub.ghost.io", pathname: "/**" },
      { protocol: "https", hostname: "static.ghost.org", pathname: "/**" },
      { protocol: "https", hostname: "yt3.ggpht.com", pathname: "/**" },
      { protocol: "https", hostname: "alifa-production.s3.ap-southeast-1.amazonaws.com", pathname: "/**" },
      { protocol: "https", hostname: "alifaedtech.com", pathname: "/**" },
      { protocol: "https", hostname: "blog.alifaedtech.com", pathname: "/**" },
    ],
  },

  // Next 15.2+ streams generateMetadata() output into <body> for non-bot user
  // agents; Next 14 always rendered it inside <head>. Matching every UA keeps
  // <title>/description/robots in <head>.
  htmlLimitedBots: /.*/,

  output: "standalone",
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
};

const sentryNextConfig = withSentryConfig(nextConfig, {
  // For all available options, see:
  // https://www.npmjs.com/package/@sentry/webpack-plugin#options

  org: "ranks-agami-new",

  project: "alifa-2",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Uncomment to route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
  // side errors will fail.
  // tunnelRoute: "/monitoring",

  // Automatically tree-shake Sentry logger statements to reduce bundle size
  disableLogger: true,

  // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
  // See the following for more information:
  // https://docs.sentry.io/product/crons/
  // https://vercel.com/docs/cron-jobs
  automaticVercelMonitors: true,
});

// Sentry adds experimental.clientTraceMetadata on Next >= 14.3, which injects
// <meta name="sentry-trace"> / <meta name="baggage"> into every page. Next 14.2
// never got them; keep the rendered <head> identical.
delete sentryNextConfig.experimental?.clientTraceMetadata;

export default sentryNextConfig;
