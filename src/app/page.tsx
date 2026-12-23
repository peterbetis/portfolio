import { Hero } from '@/components/hero/Hero';
import { Skills } from '@/components/skills/Skills';
import { Experience } from '@/components/experience/Experience';
import { Projects } from '@/components/projects/Projects';

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <div id="home" />
      <Hero />
      <div id="skills" />
      <Skills />
      <div id="experience" />
      <Experience />
      <div id="projects" />
      <Projects />
    </main>
  );
}
