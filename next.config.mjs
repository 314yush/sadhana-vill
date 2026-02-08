/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sadhana-village.org",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "sadhana-village.org",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
