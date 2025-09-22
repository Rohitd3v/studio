'use client';

import { useState } from 'react';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero-section';
import ProductsSection from '@/components/sections/products-section';
import TestimonialsSection from '@/components/sections/testimonials-section';
import HeadlineGenerator from '@/components/sections/headline-generator';
import CtaSection from '@/components/sections/cta-section';

export default function Home() {
  const [headline, setHeadline] = useState(
    'Scalable Cloud Solutions for the Modern Enterprise'
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-grow">
        <HeroSection headline={headline} />
        <ProductsSection />
        <TestimonialsSection />
        <HeadlineGenerator onHeadlineUpdate={setHeadline} />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
