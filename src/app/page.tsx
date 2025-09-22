'use client';

import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero-section';
import ProductsSection from '@/components/sections/products-section';
import TeamSection from '@/components/sections/team-section';
import TestimonialsSection from '@/components/sections/testimonials-section';
import HeadlineGenerator from '@/components/sections/headline-generator';
import CtaSection from '@/components/sections/cta-section';
import BlogSection from '@/components/sections/blog-section';
import BlogCarouselSection from '@/components/sections/blog-carousel-section';
import LogoCloudSection from '@/components/sections/logo-cloud-section';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <LogoCloudSection />
        <ProductsSection />
        <TeamSection />
        <TestimonialsSection />
        <BlogSection />
        <HeadlineGenerator onHeadlineUpdate={() => {}} />
        <CtaSection />
        <BlogCarouselSection />
      </main>
      <Footer />
    </div>
  );
}
