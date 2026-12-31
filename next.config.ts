import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // AVIF first, WebP for browsers without it.
    formats: ['image/avif', 'image/webp'],
    // The largest photo is 1800px wide, so wider sizes would only repeat the same picture.
    deviceSizes: [640, 828, 1080, 1280, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  // Addresses from the old HTML site keep working.
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:page(about|contact|cost-estimator|help|milestones|privacy|projects|services|terms).html', destination: '/:page', permanent: true },
    ];
  },
  // The opening film is 121 pictures, so browsers keep them for 30 days. Rename the folder if you replace the film.
  async headers() {
    return [{ source: '/frames/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] }];
  },
};

export default nextConfig;
