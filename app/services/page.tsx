import ServicesPage from "@/routes/services";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

const BASE_URL = SITE_URL;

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
