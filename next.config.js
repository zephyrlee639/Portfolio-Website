/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // .mdx is imported as a content module (not used as a route), so it is NOT
  // added to pageExtensions — case studies live under /content, not /app.
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: true, // static-first: serve images as-is (no Node optimizer needed)
  },
};

const withMDX = require('@next/mdx')({
  // Default @mdx-js/loader. No remark/rehype plugins needed: narrative is
  // authored with explicit blocks, and per-project metadata lives in the
  // projects manifest (src/lib/projects.ts), not in front-matter.
  extension: /\.mdx?$/,
});

module.exports = withMDX(nextConfig);
