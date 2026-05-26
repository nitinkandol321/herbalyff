/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    'ais-dev-bkcfh4pgjsg7pcx6gbkffk-109818451603.asia-southeast1.run.app',
    'ais-pre-bkcfh4pgjsg7pcx6gbkffk-109818451603.asia-southeast1.run.app',
    'localhost:3000'
  ]
};

export default nextConfig;
