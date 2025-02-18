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
    ],
  },
  experimental: {
    optimizeCss: true,
  },
};

let nextConfig = baseConfig;

if (process.env.NEXT_PUBLIC_NODE_ENV === "dev") {
  console.log("Loading BuilderDevTools for development");
  import("@builder.io/dev-tools/next").then((BuilderDevTools) => {
    nextConfig = BuilderDevTools.default()(baseConfig);
  }); // Lazy-load
}

export default nextConfig;
