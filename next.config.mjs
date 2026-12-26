/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Serve modern formats; Vercel resizes and caches them automatically.
    formats: ["image/avif", "image/webp"]
  },
  // Vercel also serves the site on its free address. Send visitors and search
  // engines to the real domain so Google doesn't index the copy.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "timelytoolbox.vercel.app" }],
        destination: "https://www.thetimelytoolbox.com/:path*",
        permanent: true
      }
    ];
  }
};

export default nextConfig;
