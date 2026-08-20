import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Voice } from "@/components/sections/voice";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";
import { About } from "@/components/sections/about";
import { Notes } from "@/components/sections/notes";
import { Footer } from "@/components/sections/footer";
import { StructuredData } from "@/components/sections/structured-data";
import { BRAND_NAME } from "@/lib/identity";

const TITLE = "SaaS Development & Next.js Developer for Hire - Tabsir CG";
const DESCRIPTION =
  "Custom SaaS development, startup MVP builds and AI workflow automation in Next.js. Freelance full-stack developer, fixed price, shipped end to end.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "/",
    siteName: BRAND_NAME,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.jpg"],
  },
};

export default function Home() {
  return (
    <>
      <StructuredData />
      <Hero />
      <Projects />
      <Voice />
      <Services />
      <Skills />
      <About />
      <Notes />
      <Footer />
    </>
  );
}
