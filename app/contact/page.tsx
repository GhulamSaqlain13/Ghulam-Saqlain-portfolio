import ContactPage from "@/routes/contact";
import type { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ghulamsaklain.dev";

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
