"use client";

import Navigation3D from "@/components/Navigation3D";
import AppDownload3D from "@/components/AppDownload3D";
import Support3D from "@/components/Support3D";
import Footer3D from "@/components/Footer3D";
import CustomCursor from "@/components/CustomCursor";
import BackgroundEffects from "@/components/BackgroundEffects";

export default function AppPage() {
  return (
    <main className="relative overflow-x-hidden">
      <CustomCursor />
      <BackgroundEffects />
      <Navigation3D />

      <div id="app-download" className="pt-20">
        <AppDownload3D />
      </div>


      <Support3D />

      <Footer3D />
    </main>
  );
}
