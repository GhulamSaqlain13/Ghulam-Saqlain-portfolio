import ServicesPage from "@/routes/services";
import type { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ghulamsaklain.dev";

export const metadata: Metadata = {
  title: "Web Development Services",
  description:
    "Custom websites, web applications, Shopify stores, and MVP development. Built for your business goals. Get a free consultation.",
  alternates: {
    canonical: `${BASE_URL}/services`,
  },
  openGraph: {
    title: "Web Development Services | Ghulam Saqlain",
    description:
      "Custom websites, web applications, Shopify stores, and MVP development. Built for your business goals. Get a free consultation.",
    url: `${BASE_URL}/services`,
    type: "website",
  },
};

export default ServicesPage;
