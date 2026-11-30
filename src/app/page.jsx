import { Container1 } from "@/components/Container1";
import { Container2 } from "@/components/Container2";
import { Footer } from "@/components/Footer";
import { Daraa, Header, Tolgoi } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import Image from "next/image";

export default function Home() {
  return (
    <main
      className="
    bg-amber-50
    "
    >
      <Header />
      <Tolgoi />
      <Hero />
      <Section />
      <Container1 />
      <Container2 />
      <Footer />
    </main>
  );
}
