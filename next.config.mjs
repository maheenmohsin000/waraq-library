/** @type {import('next').NextConfig} */

const nextConfig = {
  cacheComponents: true,
  experimental: {
  inlineCss: true,
},
  partialPrefetching: true,

  images: {
    formats: ["image/avif", "image/webp"],

    qualities: [60, 65, 70, 75],

    deviceSizes: [
      360,
      480,
      640,
      750,
      828,
      1080,
      1200,
      1440,
      1920,
      2048,
      3840,
    ],
  },
};

export default nextConfig;