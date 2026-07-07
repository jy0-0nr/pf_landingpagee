import Header from "@/components/organisms/Header";
import Hero from "@/components/organisms/Hero";
import Features from "@/components/organisms/Features";
import FAQ from "@/components/organisms/FAQ";
import ReservationForm from "@/components/organisms/ReservationForm";
import Footer from "@/components/organisms/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Features />
      <FAQ />
      <ReservationForm />
      <Footer />
    </main>
  );
}
