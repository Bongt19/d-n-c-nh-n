/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        port: "",
        pathname: '**',
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "",
        pathname: '**',
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: '**',
      }
    ],
    unoptimized: true,
  },
  reactStrictMode: true,
  trailingSlash: true,
  output: 'standalone'
};

module.exports = nextConfig;
