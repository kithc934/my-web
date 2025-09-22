// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true, // Permite usar next/image sin optimización en exportación estática
  },
};

module.exports = nextConfig;
