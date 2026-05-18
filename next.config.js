/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Enabled high-performance WebP/AVIF dynamic scaling and optimization
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // Enable asset Gzip/Brotli compression for faster loads
  compress: true,
}

module.exports = nextConfig
