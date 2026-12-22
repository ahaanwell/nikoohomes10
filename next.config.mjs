/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    SMTP_URL: process.env.SMTP_URL,
    NEXT_PUBLIC_COMPANY_EMAIL: process.env.NEXT_PUBLIC_COMPANY_EMAIL,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },

  // Redirect the apex domain to the canonical www host.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "nikoohome10.in" }],
        destination: "https://www.nikoohome10.in/:path*",
        permanent: true,
      },
    ];
  },

  async rewrites() {
    return [
      {
        source: "/images/:path*",
        destination:
          "https://res.cloudinary.com/djdp6aloi/image/upload/:path*",
      },
    ];
  },
};

export default nextConfig;