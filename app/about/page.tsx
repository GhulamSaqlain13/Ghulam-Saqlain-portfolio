import AboutPage from "@/routes/about";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

const BASE_URL = SITE_URL;

export const metadata: Metadata = {
  title: "Freelance Web Developer – About Me",
  description:
    "Hi, I'm Saqlain—a freelance full stack developer from Pakistan building websites, web apps, and e-commerce stores for global clients.",
  alternates: {
    canonical: `${BASE_URL}/about`,
  },
  openGraph: {
    title: "Freelance Web Developer – About Me | Ghulam Saqlain",
    description:
      "Hi, I'm Saqlain—a freelance full stack developer from Pakistan building websites, web apps, and e-commerce stores for global clients.",
    url: `${BASE_URL}/about`,
    type: "profile",
  },
};

export default AboutPage;
