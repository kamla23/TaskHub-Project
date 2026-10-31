import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Is configuration ko hum completely explicitly target kar rahe hain
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://192.168.10.89:5000/api/:path*', // Yeh backend Flask ko bypass karega
      },
    ];
  },
};

export default nextConfig;