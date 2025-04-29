/** @type {import('next').NextConfig} */
const baseConfig = {
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.builder.io",
      },
      {
        protocol: "https",
        hostname: "forge-saleor-dev.s3.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "forge-saleor-staging.s3.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "forge-saleor-prod.s3.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "forge-saleor-qa.s3.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "qa-graphql.simpleonlinehealthcare.co.uk",
      },
      {
        protocol: "https",
        hostname: "dev-graphql.simpleonlinehealthcare.co.uk",
      },
      {
        protocol: "https",
        hostname: "www.simpleonlinedoctor.com.au",
      },
      {
        protocol: "https",
        hostname: "googleusercontent.com",
      },
    ],
  },
  experimental: {
    optimizeCss: true,
  },
};

let nextConfig = baseConfig;

if (process.env.NEXT_PUBLIC_NODE_ENV === "dev") {
  import("@builder.io/dev-tools/next").then((BuilderDevTools) => {
    nextConfig = BuilderDevTools.default()(baseConfig);
  }); // Lazy-load
}

export default nextConfig;
