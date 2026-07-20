import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { MyStory } from "@/components/sections/MyStory";
import { WhatIDo } from "@/components/sections/WhatIDo";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { WayIThink } from "@/components/sections/WayIThink";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <MyStory />
        <WhatIDo />
        <FeaturedProjects />
        <WayIThink />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
