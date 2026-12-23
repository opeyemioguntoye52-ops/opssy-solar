import { useState } from 'react';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PackagesSection } from './components/PackagesSection';
import { ProcessSection } from './components/ProcessSection';
import { ProjectsSection } from './components/ProjectsSection';
import { QuotePrefill, QuoteSection } from './components/QuoteSection';
import { PropertyType } from './data/siteData';

export default function App() {
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | null>(null);

  const scrollToQuote = () => {
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrefillQuote = (propertyType: PropertyType, note: string) => {
    setQuotePrefill({
      propertyType,
      note,
      key: Date.now(),
    });
    scrollToQuote();
  };

  return (
    <div className="min-h-screen bg-[#041a4b]">
      <Navbar onRequestQuote={scrollToQuote} />

      <main>
        <Hero onRequestQuote={scrollToQuote} />
        <PackagesSection onSelectPackage={handlePrefillQuote} />
        <ProcessSection onRequestQuote={scrollToQuote} />
        <ProjectsSection onQuoteSimilar={handlePrefillQuote} />
        <QuoteSection prefill={quotePrefill} />
      </main>

      <Footer />
    </div>
  );
}
