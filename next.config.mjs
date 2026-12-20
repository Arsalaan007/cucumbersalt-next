/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',          // fully static site -> ./out
  trailingSlash: true,       // /print/ -> print/index.html (works on any static host)
  images: { unoptimized: true }, // images are pre-optimised by scripts/optimize-images.mjs
  reactStrictMode: true,
  poweredByHeader: false,
  // Only set when hosting under a sub-path, e.g. NEXT_PUBLIC_BASE_PATH=/cucumbersalt-next (GitHub Pages)
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
};
export default nextConfig;
