import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The site is a static export hosted on GitHub Pages.
  output: 'export',
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH || '',
  poweredByHeader: false,
  reactStrictMode: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  images: {
    // Static export cannot run the image optimiser, so assets are pre-sized WebP files.
    unoptimized: true,
  },
};

export default nextConfig;
