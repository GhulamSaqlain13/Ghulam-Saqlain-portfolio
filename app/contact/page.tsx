import ContactPage from "@/routes/contact";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

const BASE_URL = SITE_URL;

export const metadata: Metadata = {
  title: "Hire a Web Developer – Contact",
  description:
    "Ready to start your project? Send me your requirements via the form, WhatsApp, or email. I respond within 24 hours.",
  alternates: {
    canonical: `${BASE_URL}/contact`,
  },
  openGraph: {
    title: "Hire a Web Developer – Contact | Ghulam Saqlain",
    description:
      "Ready to start your project? Send me your requirements via the form, WhatsApp, or email. I respond within 24 hours.",
    url: `${BASE_URL}/contact`,
    type: "website",
  },
};

export default ContactPage;
