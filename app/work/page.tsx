import WorkPage from "@/routes/work";
import type { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ghulamsaklain.dev";

export const metadata: Metadata = {
  title: "Web Development Portfolio – Projects",
  description:
    "Browse my portfolio: business websites, web applications, React apps, Chrome extensions, and full stack projects. View live projects.",
  alternates: {
    canonical: `${BASE_URL}/work`,
  },
  openGraph: {
    title: "Web Development Portfolio – Projects | Ghulam Saqlain",
    description:
      "Browse my portfolio: business websites, web applications, React apps, Chrome extensions, and full stack projects. View live projects.",
    url: `${BASE_URL}/work`,
    type: "website",
  },
};

export default WorkPage;
