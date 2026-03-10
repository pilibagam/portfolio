/** @type {import('next').NextConfig} */
const nextConfig = {
  // ESM packages used in Server Components (renamed from experimental in Next.js 15+)
  serverExternalPackages: ["gray-matter", "reading-time"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
  },
  // Allow MDX files in content directory (processed manually, not via @next/mdx)
  pageExtensions: ["ts", "tsx", "js", "jsx"],
};

module.exports = nextConfig;
