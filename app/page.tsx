import Link from "next/link";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import CallToAction from "@/components/CallToAction";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Projects limit={3} />
      <div className="max-w-275 mx-auto px-6 md:px-12 -mt-8 pb-8">
        <Link href="/work" className="btn-outline">All work</Link>
      </div>
      <Skills />
      <CallToAction />
    </>
  );
}
