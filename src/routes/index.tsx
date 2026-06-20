import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Stats } from "@/components/site/Stats";
import { Story } from "@/components/site/Story";
import { Services } from "@/components/site/Services";
import { Bento } from "@/components/site/Bento";
import { Transformation } from "@/components/site/Transformation";
import { Reviews } from "@/components/site/Reviews";
import { Gallery } from "@/components/site/Gallery";
import { Booking } from "@/components/site/Booking";
import { Location } from "@/components/site/Location";
import { Final } from "@/components/site/Final";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "V.R. Dental Care & Dental Implant Centre — Exceptional Dental Care" },
      { name: "description", content: "Premium dental care with 15+ years of experience. Implants, smile design, orthodontics and more — delivered with precision and warmth." },
      { property: "og:title", content: "V.R. Dental Care & Dental Implant Centre" },
      { property: "og:description", content: "A luxury dental experience built around your smile." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-ink">
      <Nav />
      <Hero />
      <Stats />
      <Story />
      <Services />
      <Bento />
      <Transformation />
      <Reviews />
      <Gallery />
      <Booking />
      <Location />
      <Final />
      <Footer />
    </main>
  );
}
