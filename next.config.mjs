/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',          // fully static site -> ./out
  trailingSlash: true,       // /print/ -> print/index.html (works on any static host)
  images: { unoptimized: true }, // images are pre-optimised by scripts/optimize-images.mjs
  reactStrictMode: true,
  poweredByHeader: false,
};
export default nextConfig;
