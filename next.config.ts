import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  images: {
    domains: ['13.222.190.158', "images.uzum.uz", "cdn.dummyjson.com"],
  },
  
};
const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig)