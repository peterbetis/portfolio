import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',      // Tells Next.js to generate a static HTML site
  distDir: 'docs',       // Builds everything into the 'docs' folder for GitHub Pages
  // Set NEXT_PUBLIC_BASE_PATH (e.g. '/my-repo') when serving under a sub-path like GitHub Pages
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: {
    unoptimized: true,   // Essential for images to work on GitHub Pages
  },
  reactStrictMode: true,
};

export default nextConfig;

