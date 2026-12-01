/** @type {import('next').NextConfig} */

// Files in public/ are not content-hashed, so they cannot be cached forever:
// a replaced photo under the same name must eventually show. A month, with a
// week of serve-stale-while-refreshing, keeps repeat visits instant without
// pinning an old image for a year.
const PUBLIC_ASSET_CACHE = "public, max-age=2592000, stale-while-revalidate=604800";

const nextConfig = {
  poweredByHeader: false,

  images: {
    // AVIF first (smallest), WebP as fallback; browsers pick what they support.
    formats: ["image/avif", "image/webp"],
    // Optimised variants are kept 31 days instead of the 4-hour default, so
    // the large gallery photos are re-encoded rarely rather than constantly.
    minimumCacheTTL: 2678400,
    // Only the hosts we actually serve from. A wildcard here would let anyone
    // use this site's optimiser as a free image proxy for any URL.
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },

  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: PUBLIC_ASSET_CACHE }],
      },
    ];
  },
};

module.exports = nextConfig;
