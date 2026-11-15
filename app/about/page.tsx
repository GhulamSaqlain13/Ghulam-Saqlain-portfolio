import AboutPage from "@/routes/about";
import type { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ghulamsaklain.dev";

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
