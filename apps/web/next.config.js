/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@aylf/ui', '@aylf/shared'],
  output: 'standalone',
  webpack: (config, { dir }) => {
    const path = require('path');
    config.resolve.alias = {
      ...config.resolve.alias,
      'react-native$': 'react-native-web',
      '@': path.resolve(dir, 'src'),
    };
    return config;
  },
  experimental: {
    serverActions: true,
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001',
    NEXT_PUBLIC_COMMUNITY_API_URL: process.env.NEXT_PUBLIC_COMMUNITY_API_URL || 'http://localhost:4002',
  },
};

module.exports = nextConfig;
