import Seo from "@/components/Seo";
import About from "@/components/home/About";
import Closing from "@/components/home/Closing";
import Faq from "@/components/home/Faq";
import Hero from "@/components/home/Hero";
import Pricing from "@/components/home/Pricing";
import Process from "@/components/home/Process";
import Projects from "@/components/home/Projects";
import Strengths from "@/components/home/Strengths";
import { DEFAULT_TITLE, personJsonLd } from "@/lib/seo";

const Index = () => (
  <main>
    <Seo title={DEFAULT_TITLE} path="/" jsonLd={personJsonLd} />
    <Hero />
    <Projects />
    <Strengths />
    <Pricing />
    <Process />
    <About />
    <Faq />
    <Closing />
  </main>
);

export default Index;
