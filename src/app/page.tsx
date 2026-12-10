
import Hero from "@/components/sections/hero";
import ServicesOverview from "@/components/sections/services-overview";
import ProjectShowcase from "@/components/sections/project-showcase";
import ContactCTA from "@/components/sections/contact-cta";

export default function Home() {
  return (
    <main>
      <Hero />
      <ServicesOverview />
      <ProjectShowcase />
      <ContactCTA />
    </main>
  );
}
