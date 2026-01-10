import { Hero } from "./components/Hero";
import { Talks } from "./components/Talks";
import { WhatIDo } from "./components/WhatIDo";
import { Experience } from "./components/Experience";
import { Skills } from "./components/Skills";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Hero />
      <WhatIDo />
      <Experience />
      <Skills />
      <Talks />
    </div>
  );
}
