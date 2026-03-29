// FILE: next.config.js
const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Helps with path resolution on non-C: Windows drives
    outputFileTracingRoot: path.join(__dirname),
  },
};

module.exports = nextConfig;
