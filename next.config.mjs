/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: process.env.PAGES_BASE || "",
  images: { unoptimized: true },
};

export default nextConfig;
