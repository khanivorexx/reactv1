import { Container1 } from "@/components/Container1";
import { Container2 } from "@/components/Container2";
import { Footer } from "@/components/Footer";
import { Daraa, Header, Tolgoi } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Repeat } from "@/components/repeat";
import { Section } from "@/components/Section";
import Image from "next/image";

export default function Home() {
  return (
    <main
      className="
    bg-amber-50
    text-black
    "
    >
      <Header />
      <Tolgoi />
      <Hero />
      <Section />
      <div
        className="
      flex
      gap-7
      border-b-1
    border-gray-500/10
    pb-10
    max-w-7xl
    m-auto"
      >
        <Repeat
          img="https://t3.ftcdn.net/jpg/00/80/72/90/360_F_80729070_Fg588yDXhgfzTmMmKACcOCY73Lem29Q7.jpg"
          min="DESIGN · 5 MIN"
          title="On Deliberate Slowness in Modern Craftsmanship"
          desc="Why the refusal to accelerate manual precision yields objects that age with..."
          author="ELENA ROSTOVA"
        />
        <Repeat
          img="https://static.vecteezy.com/system/resources/thumbnails/049/508/167/small/this-vintage-black-and-white-image-of-stacked-newspapers-captures-the-essence-of-traditional-media-evoking-nostalgia-and-highlighting-its-historical-significance-in-communication-photo.jpg"
          min="CULTURE · 8 MIN"
          title="The Ephemeral Nature of Digital Archives"
          desc="Examining bit rot, ephemeral storage clouds, and our delicate collective..."
          author="MARC CHEN"
        />
        <Repeat
          img="https://ichef.bbci.co.uk/news/480/cpsprodpb/B122/production/_131064354_riba62608timstreet-porter.jpg.webp"
          min="VISUALS · 4 MIN"
          title="Typography as Ambient Atmosphere"
          desc="How kerning, ligature weight, and leading construct the subconscious acoustic..."
          author="ARIA LINDQVIST"
        />
        <Repeat
          img="https://media.licdn.com/dms/image/v2/D4E12AQHXIZNcmz_M6A/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1668773934188?e=2147483647&v=beta&t=q_UbSrw4uaAaHbouhU8hKlrBusrJbJvky-dCL0IDA7U"
          min="TRAVEL · 6 MIN"
          title="Notes from a Hillside Studio in Kyoto"
          desc="Reflections on timber joints, rainfall rhythm on copper gutters, and finding..."
          author="• JULIAN VANCE"
        />
      </div>
      <Container1 />
      <Container2 />
      <Footer />
    </main>
  );
}
