import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import Features from "@/components/Features";
import Booking from "@/components/Booking";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section - Dark background with autoplay video */}
      <Hero />

      {/* Social Proof Section - Testimonials and video */}
      <SocialProof />

      {/* Features Section - What you'll get with wavy divider */}
      <Features />

      {/* Booking Section - Form + Cal.com embed */}
      <Booking />

      {/* FAQ Section - Accordion */}
      <FAQ />
    </main>
  );
}
