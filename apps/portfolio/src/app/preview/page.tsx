import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Projects } from "@/components/sections/projects";
import { Voice } from "@/components/sections/voice";
import { Notes } from "@/components/sections/notes";
import { Footer } from "@/components/sections/footer";

export const metadata = { robots: { index: false, follow: false } };

export default function PreviewPage() {
  return (
    <>
      <Hero />
      <Skills />
      <About />
      <Services />
      <Projects />
      <Voice />
      <Notes />
      <Footer />
    </>
  );
}
