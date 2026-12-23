import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Segments from './components/Segments';
import Features from './components/Features';
import PlatformHighlights from './components/PlatformHighlights';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import FooterCTA from './components/FooterCTA';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <Segments />
        <Features />
        <PlatformHighlights />
        <Pricing />
        <FAQ />
      </main>
      <FooterCTA />
      <Analytics />
    </div>
  );
}
