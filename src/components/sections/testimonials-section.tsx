import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import TestimonialCard from '@/components/testimonial-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AnimatedSection from '../animated-section';

const testimonials = [
  {
    quote: "CloudRise has been a game-changer for our infrastructure. The scalability and performance are unmatched, allowing us to serve our customers better than ever before.",
    name: "Jane Doe",
    title: "CTO, TechCorp",
    logoId: "logo-techcorp"
  },
  {
    quote: "The reliability of CloudRise's managed databases has saved us countless hours of maintenance. Their support team is also incredibly responsive and knowledgeable.",
    name: "John Smith",
    title: "Head of Engineering, Innovate Inc.",
    logoId: "logo-innovateio"
  },
  {
    quote: "Migrating to CloudRise was seamless. We saw an immediate improvement in performance and a significant reduction in our operational costs. Highly recommended!",
    name: "Emily White",
    title: "CEO, Data Insights",
    logoId: "logo-datainsights"
  },
  {
    quote: "The security features provided by CloudRise give us peace of mind. We handle sensitive data, and their platform ensures we meet all compliance requirements.",
    name: "Michael Brown",
    title: "CISO, Globex Corporation",
    logoId: "logo-globex"
  }
];

export default function TestimonialsSection() {
  const logos = PlaceHolderImages;
  
  const testimonialsWithLogos = testimonials.map(t => {
    const logo = logos.find(l => l.id === t.logoId);
    return { ...t, logoUrl: logo?.imageUrl || '', logoHint: logo?.imageHint || 'company logo' };
  });

  return (
    <AnimatedSection id="testimonials" className="w-full bg-card">
      <div className="container mx-auto max-w-5xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary md:text-4xl">
            Trusted by Industry Leaders
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            See what our satisfied customers have to say about CloudRise.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {testimonialsWithLogos.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-4">
                  <TestimonialCard {...testimonial} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </AnimatedSection>
  );
}
