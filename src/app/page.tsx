import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import UpcomingReleases from "@/components/UpcomingReleases";
import Collections from "@/components/Collections";
import DaurWorld from "@/components/DaurWorld";
import Connect from "@/components/Connect";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        {/* <Philosophy /> */}
        <UpcomingReleases />
        <Collections />
        <DaurWorld />
        <Connect />
      </main>

      <Footer />
    </>
  );
}