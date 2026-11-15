import ClientAssistant from "@/components/ClientAssistant";
import SiteMotion from "@/components/SiteMotion";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "@/styles.css";
import { Toaster } from "sonner";
import WhatsAppButton from "@/components/WhatsAppButton";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ghulamsaklain.dev";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Full Stack Developer – Websites & Web Apps | Ghulam Saqlain",
    template: "%s | Ghulam Saqlain",
  },
  description:
    "I build fast, modern websites and web applications for businesses worldwide. React, Next.js, Node.js. Let's discuss your project.",
  authors: [{ name: "Ghulam Saqlain" }],
  creator: "Ghulam Saqlain",
  keywords: [
    "full stack developer",
    "web developer",
    "React developer",
    "Next.js developer",
    "web applications",
    "business websites",
    "freelance developer",
  ],
  openGraph: {
    title: "Full Stack Developer – Websites & Web Apps | Ghulam Saqlain",
    description:
      "I build fast, modern websites and web applications for businesses worldwide. React, Next.js, Node.js. Let's discuss your project.",
    url: BASE_URL,
    siteName: "Ghulam Saqlain",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ghulam Saqlain – Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Full Stack Developer – Websites & Web Apps | Ghulam Saqlain",
    description:
      "I build fast, modern websites and web applications for businesses worldwide. React, Next.js, Node.js.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakarta.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {children}
        <SiteMotion />
        <WhatsAppButton />
        <ClientAssistant />
        <Toaster theme="dark" richColors />
      </body>
    </html>
  );
}
