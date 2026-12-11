import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { MenuOrServices } from "@/components/MenuOrServices";
import { Reviews } from "@/components/Reviews";
import { FAQ } from "@/components/FAQ";
import { LocationAndContact } from "@/components/LocationAndContact";
import { Footer } from "@/components/Footer";
import { BookingControls } from "@/components/BookingControls";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Features />
        <MenuOrServices />
        <Reviews />
        <FAQ />
        <LocationAndContact />
      </main>
      <Footer />
      <BookingControls />
    </>
  );
}
