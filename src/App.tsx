import { MessageCircle } from "lucide-react";
import { site } from "@/site.config";
import { StickyBar } from "@/components/shared/StickyBar";
import { Header } from "@/sections/Header";
import { Hero } from "@/sections/Hero";
import { Services } from "@/sections/Services";
import { Why } from "@/sections/Why";
import { Reviews } from "@/sections/Reviews";
import { Quote } from "@/sections/Quote";
import { Footer } from "@/sections/Footer";
import { smsHref } from "@/sections/links";

// Helps Google show the business in local search results
const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  telephone: site.phone,
  email: site.email,
  areaServed: site.areas,
  address: { "@type": "PostalAddress", addressLocality: site.location },
  sameAs: [site.instagram].filter(Boolean),
};

export default function App() {
  return (
    <>
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      <div id="top" />
      <Header />
      <main>
        <Hero />
        <Services />
        <Why />
        <Reviews />
        <Quote />
      </main>
      <Footer />
      <StickyBar
        actions={[
          { label: "Text us", href: smsHref, icon: <MessageCircle className="size-5" /> },
          { label: "Get a quote", href: "#quote", primary: true },
        ]}
      />
    </>
  );
}
