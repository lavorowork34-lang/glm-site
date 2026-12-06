"use client";

import Navigation3D from "@/components/Navigation3D";
import Hero3D from "@/components/Hero3D";
import About3D from "@/components/About3D";
import Testimonials3D from "@/components/Testimonials3D";
import ResultsCarousel3D from "@/components/ResultsCarousel3D";
import Contact3D from "@/components/Contact3D";
import Footer3D from "@/components/Footer3D";
import CustomCursor from "@/components/CustomCursor";
import BackgroundEffects from "@/components/BackgroundEffects";
import Method3D from "@/components/Method3D";
import VortexVideo from "@/components/VortexVideo";
import FixedDoctorButton from "@/components/FixedDoctorButton";

export default function HomeClient() {
  // URL Google Maps
  const googleMapsEmbedUrl = "https://www.google.com/maps/d/embed?mid=1ZmXRRUH9OEaeN-FVhtluuDGeo32c-SU&ehbc=2E312F";

  return (
    <main className="relative overflow-x-hidden">
      {/* Effetti cursore e sfondo */}
      <CustomCursor />
      <BackgroundEffects />

      {/* Navbar e pulsante fisso */}
      <Navigation3D />
      <FixedDoctorButton />

      {/* Hero con Matrix Loader integrato */}
      <div id="home">
        <Hero3D />
      </div>

      {/* Sezioni principali */}
      <About3D />
        <div id="method">
          <Method3D />
        </div>
        <VortexVideo />
      <div id="testimonials">
        <Testimonials3D />
      </div>
      <div id="risultati">
        <ResultsCarousel3D />
      </div>
      <Contact3D />

      {/* Google Maps responsive */}
      <div className="my-16 px-4 flex justify-center w-full">
        <div className="w-full max-w-7xl aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl border border-sky-500/20">
          <iframe
            src={googleMapsEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Posizione della nostra sede"
            className="w-full h-full"
          />
        </div>
      </div>

      {/* Footer */}
      <Footer3D />
    </main>
  );
}
