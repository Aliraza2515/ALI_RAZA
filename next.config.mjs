import { fileURLToPath } from 'url';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compiler: {
    emotion: true,
  },
  experimental: {
    optimizePackageImports: ['@mui/material', '@mui/icons-material', 'react-icons'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: '**' }],
  },
  transpilePackages: ['three'],
  webpack(config) {
    config.resolve.alias['hls.js'] = fileURLToPath(new URL('./src/lib/hls-mock.js', import.meta.url));
    return config;
  },
};

export default nextConfig;
